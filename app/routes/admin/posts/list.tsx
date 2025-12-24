import { PostsPage } from "~/admin/pages/posts";
import type { Route } from "../../../+types/root";
import { AdminLayout } from "~/admin/layout";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Posts() {
  return (
    <AdminLayout title="Posts">
      <PostsPage />
    </AdminLayout>
  );
}
