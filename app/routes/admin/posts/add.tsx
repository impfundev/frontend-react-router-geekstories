import type { Route } from "../../../+types/root";
import { PostForm } from "~/admin/pages/posts/form";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function AddPosts() {
  return <PostForm />;
}
