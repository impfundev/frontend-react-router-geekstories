import { LoginPage } from "~/admin/pages/auth/login";
import type { Route } from "../../+types/root";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Admin Login" }];
}

export default function Posts() {
  return <LoginPage />;
}
