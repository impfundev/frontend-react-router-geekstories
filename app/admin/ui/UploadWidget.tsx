import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { api } from "~/api";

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

export const UploadDragNDropWidget = ({
  name,
  values,
  setFieldValue,
  setFieldTouched,
}: UploadWidgetProps) => {
  const [imageUrl, setImageUrl] = useState(values);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setImageUrl(values);
  }, [values]);

  const handleUploadFile = (file: File) => {
    if (isUploading) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    axios
      .post(api.media.upload, formData)
      .then((res) => {
        const url = res.data.secure_url;
        setImageUrl(url);
        setFieldValue(name, url);
        setFieldTouched(name, true);
      })
      .catch((err) => {
        console.error("Upload failed", err);
        alert("Upload failed!");
      })
      .finally(() => {
        setIsUploading(false);
      });
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleUploadFile(e.dataTransfer.files[0]);
    }
  };
  const handleClickDropzone = () => {
    fileInputRef.current?.click();
  };
  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleUploadFile(e.target.files[0]);
    }
  };

  return (
    <div>
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClickDropzone}
      >
        {isUploading && (
          <button disabled>
            <i>attach_file</i>
            <span>File</span>
            Uploading...
          </button>
        )}
        {!imageUrl && !isUploading && (
          <button>
            <i>attach_file</i>
            Upload & Select File Image
          </button>
        )}
        {imageUrl && !isUploading && (
          <button>
            <i>attach_file</i>
            Replace File Image
          </button>
        )}
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelected}
        hidden
        accept="image/*"
      />
    </div>
  );
};
