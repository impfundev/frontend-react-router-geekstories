import axios from "axios";
import { useState, useEffect } from "react";
import { api } from "~/api";
import { UploadDragNDropWidget } from "./UploadWidget";

interface CloudinaryMedia {
  public_id: string;
  secure_url: string;
  format: string;
  width: number;
  height: number;
}

interface UploadWidgetProps {
  name: string;
  values: string;
  setFieldValue: (field: string, value: any, shouldValidate?: boolean) => void;
  setFieldTouched: (
    field: string,
    isTouched?: boolean,
    shouldValidate?: boolean
  ) => void;
}

export const DialogMediaWidget = ({
  name,
  values,
  setFieldValue,
  setFieldTouched,
}: UploadWidgetProps) => {
  const [imageUrl, setImageUrl] = useState(values);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [mediaList, setMediaList] = useState<CloudinaryMedia[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setImageUrl(values);
  }, [values]);

  const fetchMedia = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await axios.get(api.media.list, {
        withCredentials: true,
      });
      const result = response.data;
      const data: CloudinaryMedia[] = result;
      setMediaList(data);
      console.log(mediaList);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unknown error occurred"
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Handler untuk membuka dialog
  const handleOpenDialog = () => {
    fetchMedia(); // Ambil media list saat dialog dibuka
    setIsDialogOpen(true);
  };

  // Handler untuk menutup dialog
  const handleCloseDialog = () => {
    setIsDialogOpen(false);
  };

  // Handler saat gambar dipilih
  const handleSelectMedia = (media: CloudinaryMedia) => {
    const url = media.secure_url;

    // 1. Update state lokal untuk preview
    setImageUrl(url);

    // 2. Update Formik
    setFieldValue(name, url);
    setFieldTouched(name, true);

    // 3. Tutup dialog
    handleCloseDialog();
  };

  // Handler untuk menghapus gambar
  const handleDeleteMedia = async (public_id: string) => {
    if (
      !window.confirm("Are you sure you want to delete this image permanently?")
    ) {
      return;
    }

    try {
      await axios.post(
        api.media.delete,
        { public_id },
        {
          withCredentials: true,
        }
      );

      alert("Image deleted successfully");
      fetchMedia();
      if (imageUrl.includes(public_id)) {
        setImageUrl("");
        setFieldValue(name, "");
      }
    } catch (err) {
      alert(err instanceof Error ? err.message : "An unknown error occurred");
    }
  };

  return (
    <div className="center-align middle-align">
      {/* Tampilkan gambar preview jika ada */}
      <div>
        {imageUrl && (
          <img
            src={imageUrl}
            alt="Preview"
            style={{
              width: "500px",
              height: "auto",
              display: "block",
              marginBottom: "10px",
              border: "1px solid #ddd",
            }}
          />
        )}

        {/* Tombol untuk membuka dialog media kustom */}
        <nav>
          <button type="button" onClick={handleOpenDialog}>
            <i>image</i>
            {imageUrl ? "Change Image" : "Browse Media Library"}
          </button>

          <UploadDragNDropWidget
            name="image"
            values={imageUrl}
            setFieldValue={setFieldValue}
            setFieldTouched={setFieldTouched}
          />
        </nav>
      </div>

      {/* Dialog Kustom */}
      {isDialogOpen && (
        <MediaDialog
          isLoading={isLoading}
          error={error}
          mediaList={mediaList}
          isDialogOpen={isDialogOpen}
          onClose={handleCloseDialog}
          onSelect={handleSelectMedia}
          onDelete={handleDeleteMedia}
        />
      )}
    </div>
  );
};

interface MediaDialogProps {
  isLoading: boolean;
  error: string | null;
  mediaList: CloudinaryMedia[];
  isDialogOpen: boolean;
  onClose: () => void;
  onSelect: (media: CloudinaryMedia) => void;
  onDelete: (public_id: string) => void;
}

const MediaDialog = ({
  isLoading,
  error,
  mediaList,
  isDialogOpen,
  onClose,
  onSelect,
  onDelete,
}: MediaDialogProps) => (
  <>
    <div className="overlay blur active" onClick={onClose}></div>
    <dialog className={`${isDialogOpen && "active"}`}>
      <h5>Media Library</h5>
      {/* Dialog Content */}
      <div onClick={(e) => e.stopPropagation()}>
        <div>
          {isLoading && <p>Loading media...</p>}
          {error && <p style={{ color: "red" }}>Error: {error}</p>}

          {!isLoading && !error && (
            <div className="grid">
              {mediaList && mediaList.length === 0 ? (
                <p>No media found.</p>
              ) : (
                mediaList &&
                mediaList.map((media) => (
                  <div
                    key={media.public_id}
                    className="s6 padding bottom-margin large-margin"
                  >
                    <img
                      src={media.secure_url}
                      alt={media.public_id}
                      className="responsive"
                    />
                    <nav>
                      <button onClick={() => onSelect(media)}>
                        <i>check</i>
                        Select
                      </button>
                      <button
                        onClick={() => onDelete(media.public_id)}
                        className="error"
                      >
                        <i>delete</i>
                        Delete
                      </button>
                    </nav>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
      <nav className="fixed top transparent">
        <button className="secondary" onClick={onClose}>
          <i>close</i>
          Close
        </button>
      </nav>
    </dialog>
  </>
);
