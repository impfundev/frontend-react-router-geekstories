import { AdminLayout } from "~/admin/layout";
import type { Route } from "../../../+types/root";
import { TagsPage } from "~/admin/pages/tags";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Tags() {
  return (
    <AdminLayout title="Tags">
      <TagsPage />
    </AdminLayout>
  );
}
