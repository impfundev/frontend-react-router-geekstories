import axios from "axios";
import type { Route } from "../../../+types/root";
import { PostForm } from "~/admin/pages/posts/form";
import { api } from "~/api/index";
import { useLoaderData } from "react-router";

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

  let post;
  if (id) {
    try {
      const response = await axios.get(`${api.posts.get}/${id}`, {
        headers: {
          Cookie: cookieHeader || "",
        },
        withCredentials: true,
      });

      if (response.status == 200) {
        post = response.data.data;
      }
    } catch (error) {
      console.error("Gagal mengambil post:", error);
    }
  }

  return { post };
}

export default function EditPosts({ params }: Route.ComponentProps) {
  const { post } = useLoaderData<typeof loader>();
  if (!post) return <div>Post not found.</div>;
  return <PostForm initial={post} />;
}
