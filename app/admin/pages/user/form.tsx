import axios from "axios";
import { useSetAtom } from "jotai";
import { memo, useCallback } from "react";
import { Link } from "react-router";
import { processingAtom } from "~/admin/hooks/progress";
import { AdminLayout } from "~/admin/layout";
import { api } from "~/api";
import type { User } from "~/admin/types";
import { Formik, Form } from "formik";
import { slugify } from "../../../../utils/slugify";

export const UserForm = ({ initial }: { initial?: Partial<User> }) => {
  const setProgress = useSetAtom(processingAtom);
  const formInitialValues = {
    name: initial?.name || "",
    username: initial?.username || "",
    email: initial?.email || "",
    password: initial?.password || "",
    confirm_password: initial?.confirm_password || "",
  };

  const handleFormSubmit = useCallback(
    (values: {
      name: string;
      username: string;
      email: string;
      password?: string;
      confirm_password?: string;
    }) => {
      if (!values.name) {
        alert("Name and Slug cannot be empty");
        return;
      }

      if (values.password || values.confirm_password) {
        if (values.password !== values.confirm_password) {
          alert("Invalid: Password & Confirm New Password");
          return;
        }
      }

      setProgress(true);
      let url = api.user.get + "/";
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
          window.location.href = "/admin/";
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
        const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          const { value } = e.target;
          handleChange(e);
          setFieldValue("slug", slugify(value));
        };

        return (
          <AdminLayout
            title={initial?.id ? "Edit User" : "New User"}
            mode="add"
          >
            <Form className="post-form">
              <div className="field border">
                <input
                  type="text"
                  name="name"
                  value={values.name}
                  onChange={handleNameChange}
                  onBlur={handleBlur}
                  placeholder="Enter name"
                  maxLength={80}
                />
                <span className="helper">Max 80 character</span>
              </div>

              <div className="field border">
                <input
                  type="text"
                  name="username"
                  value={values.username}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Enter username"
                  maxLength={100}
                />
                <span className="helper">Max 100 character</span>
              </div>

              <div className="field border">
                <input
                  type="email"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Enter email"
                />
              </div>

              <div className="field border">
                <input
                  type="password"
                  name="password"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Enter new password"
                />
              </div>

              <div className="field border">
                <input
                  type="confirm_password"
                  name="confirm_password"
                  value={values.confirm_password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Enter confirm new password"
                />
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
      <Link className="active" to="/admin/">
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
