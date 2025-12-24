import axios from "axios";
import type { Route } from "../../../+types/root";
import { api } from "~/api/index";
import { useLoaderData } from "react-router";
import { UserForm } from "~/admin/pages/user/form";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export async function loader({ params, request }: Route.LoaderArgs) {
  const query = params as { id?: string };
  const id = query.id;
  const cookieHeader = request.headers.get("Cookie");

  let user;
  if (id) {
    try {
      const response = await axios.get(`${api.user.get}/${id}`, {
        headers: {
          Cookie: cookieHeader || "",
        },
        withCredentials: true,
      });

      if (response.status == 200) {
        user = response.data.data;
      }
    } catch (error) {
      console.error("Gagal mengambil user:", error);
    }
  }

  return { user };
}

export default function EditTags({ params }: Route.ComponentProps) {
  const { user } = useLoaderData<typeof loader>();
  if (!user) return <div>Tag not found.</div>;
  return <UserForm initial={user} />;
}
