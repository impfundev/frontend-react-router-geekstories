import axios from "axios";
import { useSetAtom } from "jotai";
import { memo, useCallback } from "react";
import { Link } from "react-router";
import { processingAtom } from "~/admin/hooks/progress";
import { AdminLayout } from "~/admin/layout";
import { api } from "~/api";
import type { Tag } from "~/admin/types";
import { Formik, Form } from "formik";
import { slugify } from "../../../../utils/slugify";
import { DialogMediaWidget } from "~/admin/ui/MediaDialog";

export const TagForm = ({ initial }: { initial?: Partial<Tag> }) => {
  const setProgress = useSetAtom(processingAtom);
  const formInitialValues = {
    name: initial?.name || "",
    slug: initial?.slug || "",
    image: initial?.image || "",
    description: initial?.description || "",
  };

  const handleFormSubmit = useCallback(
    (values: { name: string; slug: string }) => {
      if (!values.name || !values.slug) {
        alert("Name and Slug cannot be empty");
        return;
      }

      setProgress(true);
      let url = api.tags.get + "/";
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
            alert("Tag saved");
          } else {
            window.location.href = "/admin/tags/";
          }
        })
        .catch((error) => {
          setProgress(false);
          alert(error);
        });
    },
    [initial, setProgress]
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
      }) => {
        const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          const { value } = e.target;
          handleChange(e);
          setFieldValue("slug", slugify(value));
        };

        return (
          <AdminLayout title={initial?.id ? "Edit Tag" : "New Tag"} mode="add">
            <div className="form-group">
              <DialogMediaWidget
                name="image"
                values={values.image}
                setFieldValue={setFieldValue}
                setFieldTouched={setFieldTouched}
              />
            </div>

            <Form className="post-form">
              <div className="field border">
                <input
                  type="text"
                  name="name"
                  value={values.name}
                  onChange={handleNameChange}
                  onBlur={handleBlur}
                  placeholder="Enter tag name"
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
                  placeholder="Enter slug"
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
              <FormToolbar handleSubmit={handleSubmit} />
            </Form>
          </AdminLayout>
        );
      }}
    </Formik>
  );
};

const FormToolbar = memo(({ handleSubmit }: { handleSubmit: () => void }) => (
  <div className="fixed top right margin padding" style={{ zIndex: 90 }}>
    <nav className="toolbar transparent">
      <Link className="active" to="/admin/tags/">
        <i>chevron_left</i>
        <div>Back</div>
      </Link>
      <button type="button" onClick={handleSubmit}>
        <i>save</i>
        <div>Save</div>
      </button>
    </nav>
  </div>
));
