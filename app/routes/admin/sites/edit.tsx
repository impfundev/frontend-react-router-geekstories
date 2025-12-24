import axios from "axios";
import type { Route } from "../../../+types/root";
import { api } from "~/api/index";
import { useLoaderData } from "react-router";
import { SiteForm } from "~/admin/pages/sites/form";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export async function loader({ params, request }: Route.LoaderArgs) {
  const query = params as { id?: string };
  const id = query.id;

  // 1. Ambil header 'Cookie' dari permintaan masuk (browser ke server)
  const cookieHeader = request.headers.get("Cookie");

  let site;
  if (id) {
    try {
      const response = await axios.get(`${api.sites.get}/${id}`, {
        headers: {
          Cookie: cookieHeader || "",
        },
        withCredentials: true,
      });

      if (response.status == 200) {
        site = response.data.data;
      }
    } catch (error) {
      console.error("Gagal mengambil site:", error);
    }
  }

  return { site };
}

export default function EditSites({ params }: Route.ComponentProps) {
  const { site } = useLoaderData<typeof loader>();
  if (!site) return <div>Site not found.</div>;
  return <SiteForm initial={site} />;
}
