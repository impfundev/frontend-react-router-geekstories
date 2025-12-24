import axios from "axios";
import { useSetAtom } from "jotai";
import { memo, useCallback } from "react";
import { Link } from "react-router";
import { processingAtom } from "~/admin/hooks/progress";
import { AdminLayout } from "~/admin/layout";
import { api } from "~/api";
import type { Site } from "~/admin/types";
import { Formik, Form } from "formik";

export const SiteForm = ({ initial }: { initial?: Partial<Site> }) => {
  const setProgress = useSetAtom(processingAtom);
  const formInitialValues = {
    name: initial?.name || "",
    description: initial?.description || "",
    is_used: initial?.is_used || false,
  };

  const handleFormSubmit = useCallback(
    (values: { name: string; description: string; is_used: boolean }) => {
      if (!values.name) {
        alert("Name and Slug cannot be empty");
        return;
      }

      setProgress(true);
      let url = api.sites.get + "/";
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
            alert("Site saved");
          } else {
            window.location.href = "/admin/sites/";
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
      {({ values, handleChange, handleBlur, handleSubmit, setFieldValue }) => {
        return (
          <AdminLayout
            title={initial?.id ? "Edit Site" : "New Site"}
            mode="add"
          >
            <Form className="post-form">
              <div className="field border">
                <input
                  type="text"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Enter site name"
                  maxLength={80}
                />
                <span className="helper">Max 80 character</span>
              </div>

              <div className="field border">
                <input
                  type="text"
                  name="description"
                  value={values.description}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Enter Description"
                  maxLength={100}
                />
                <span className="helper">Max 100 character</span>
              </div>

              <div className="form-group middle-align bottom-margin">
                <label className="switch">
                  <input
                    type="checkbox"
                    name="is_used"
                    checked={values.is_used}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  <span></span>
                </label>
                <label className="left-margin small-margin">Used</label>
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
      <Link className="active" to="/admin/sites/">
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
