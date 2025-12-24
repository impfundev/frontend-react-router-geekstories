import axios from "axios";
import { useSetAtom } from "jotai";
import { memo, useCallback, useEffect, useState } from "react";
import { Link } from "react-router";
import { processingAtom } from "~/admin/hooks/progress";
import { AdminLayout } from "~/admin/layout";
import WysiwygEditor from "~/admin/ui/Editor";
import { api } from "~/api/index";
import { Formik, Form } from "formik";
import { DialogMediaWidget } from "~/admin/ui/MediaDialog";
import { TagsCombobox } from "~/admin/ui/TagsCombobox";
import type { Post } from "~/admin/types";

export const PostForm = ({ initial }: { initial?: Partial<Post> }) => {
  const setProgress = useSetAtom(processingAtom);
  const [isUseMedia, setUseMedia] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isRenderEditor, setRenderEditor] = useState(false);

  useEffect(() => {
    setMounted(true);
    setRenderEditor(true);

    async () => {
      const getMediaStatus = await fetch(api.media.status, { method: "GET" });
      const mediaStatus = await getMediaStatus.json();
      setUseMedia(mediaStatus.active);
    };
  }, []);

  const formInitialValues = {
    id: initial?.id,
    title: initial?.title || "",
    slug: initial?.slug || "",
    description: initial?.description || "",
    content: initial?.content || "",
    published: initial?.published || false,
    image: initial?.image || "",
    tags: initial?.tags || [],
  };

  const handleFormSubmit = useCallback(
    (values: Partial<Post>) => {
      console.log(values);
      if (
        !values ||
        !values.title ||
        !values.slug ||
        !values.description ||
        !values.content
      )
        return alert("Title, Slug, Description & Content is required");

      setProgress(true);

      let url = api.posts.get + "/";
      let save = axios.post;
      if (initial && initial.id) {
        url += initial.id;
        save = axios.put;
      }
      save(url, values, {
        withCredentials: true,
      })
        .then((res) => {
          setProgress(false);
          if (initial && initial.id) {
            alert("Post saved");
          } else {
            window.location.href = "/admin/posts/";
          }
        })
        .catch((error) => {
          setProgress(false);
          alert(error);
        });
    },
    [initial, setProgress]
  );

  if (!mounted)
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(255,255,255,0.8)",
          zIndex: 20,
        }}
      >
        Loading editor...
      </div>
    );

  return (
    <Formik
      initialValues={formInitialValues}
      onSubmit={handleFormSubmit}
      enableReinitialize
    >
      {({
        values,
        handleChange,
        handleBlur,
        handleSubmit,
        setFieldValue,
        setFieldTouched,
      }) => (
        <AdminLayout title={initial?.id ? "Edit Post" : "New Post"} mode="add">
          <Form className="post-form">
            {isUseMedia && (
              <div className="form-group">
                <DialogMediaWidget
                  name="image"
                  values={values.image}
                  setFieldValue={setFieldValue}
                  setFieldTouched={setFieldTouched}
                />
              </div>
            )}

            <div className="field border">
              <input
                type="text"
                name="title"
                value={values.title}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter title"
                maxLength={80}
              />
              <span className="helper">Max 80 character</span>
            </div>

            <div className="field border">
              <input
                type="text"
                name="slug"
                value={values.slug}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter Slug"
                maxLength={100}
              />
              <span className="helper">Max 100 character</span>
            </div>

            <div className="field border">
              <input
                type="text"
                name="description"
                value={values.description}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter description"
                maxLength={150}
              />
              <span className="helper">Max 150 character</span>
            </div>

            <TagsCombobox
              name="tags"
              values={values.tags}
              setFieldValue={setFieldValue}
            />

            <div className="form-group middle-align bottom-margin">
              <label className="switch">
                <input
                  type="checkbox"
                  name="published"
                  checked={values.published}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                <span></span>
              </label>
              <label className="left-margin small-margin">Published</label>
            </div>

            <div className="form-group">
              <label>Content</label>
              {isRenderEditor && (
                <WysiwygEditor
                  value={values.content}
                  onChange={(html: string) => setFieldValue("content", html)}
                />
              )}
            </div>
          </Form>
          <FormToolbar
            handleSubmit={handleSubmit}
            preview={api.posts.preview + "/" + values.slug}
          />
        </AdminLayout>
      )}
    </Formik>
  );
};

const FormToolbar = memo(
  ({
    handleSubmit,
    preview,
  }: {
    handleSubmit: () => void;
    preview: string;
  }) => (
    <div className="fixed top right margin padding" style={{ zIndex: 90 }}>
      <nav className="toolbar transparent">
        <Link className="active" to="/admin/posts/">
          <i>chevron_left</i>
          <div>Back</div>
        </Link>
        <Link to={preview} target="_blank" className="active" type="button">
          <i>preview</i>
          <div>Preview</div>
        </Link>
        <button type="button" onClick={handleSubmit}>
          <i>save</i>
          <div>Save</div>
        </button>
      </nav>
    </div>
  )
);
