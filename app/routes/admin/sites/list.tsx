import { AdminLayout } from "~/admin/layout";
import type { Route } from "../../../+types/root";
import { SitesPage } from "~/admin/pages/sites";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Sites() {
  return (
    <AdminLayout title="Sites">
      <SitesPage />
    </AdminLayout>
  );
}
