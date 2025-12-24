import { AdminLayout } from "~/admin/layout";
import type { Route } from "../../+types/root";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const stats = [
    { label: "Total Page View", value: 10000 },
    { label: "Total Unique Page View", value: 10000 },
    { label: "Total Posts", value: 10000 },
    { label: "Average Post/View", value: 10000 },
  ];

  return (
    <AdminLayout title="Home">
      <div className="grid">
        {stats.map((s, i) => (
          <article key={i} className="s3">
            <p>{s.label}</p>
            <h5>{s.value}</h5>
          </article>
        ))}
      </div>
    </AdminLayout>
  );
}
