import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  route("/admin/", "routes/admin/home.tsx"),
  route("/admin/login/", "routes/admin/login.tsx"),
  route("/admin/posts/", "routes/admin/posts/list.tsx"),
  route("/admin/posts/add/", "routes/admin/posts/add.tsx"),
  route("/admin/posts/edit/:id", "routes/admin/posts/edit.tsx"),
  route("/admin/tags/", "routes/admin/tags/list.tsx"),
  route("/admin/tags/add/", "routes/admin/tags/add.tsx"),
  route("/admin/tags/edit/:id", "routes/admin/tags/edit.tsx"),
  route("/admin/sites/", "routes/admin/sites/list.tsx"),
  route("/admin/sites/add/", "routes/admin/sites/add.tsx"),
  route("/admin/sites/edit/:id", "routes/admin/sites/edit.tsx"),
  route("/admin/user/edit/:id", "routes/admin/user/edit.tsx"),
] satisfies RouteConfig;
