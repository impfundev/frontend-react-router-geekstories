import { useEffect, useState } from "react";

import type { Profile } from "../types";
import { ProfileMenu } from "./Profile";
import { api } from "~/api";

export const Navbar = ({
  title,
  mode = "list",
  toolbar,
}: {
  title: string;
  mode?: "add" | "edit" | "list";
  toolbar?: React.ReactNode;
}) => {
  const [profile, setPorfile] = useState<Profile>();

  useEffect(() => {
    (async () => {
      const res = await fetch(api.auth.profile, {
        method: "GET",
        cache: "no-cache",
        credentials: "include",
      });

      if (res.ok) {
        const json = await res.json();
        const data: Profile = json.data;
        setPorfile(data);
      } else {
        window.location.href = "/admin/login/";
      }
    })();
  }, []);

  return (
    <nav className="no-margin">
      <h4 className="max padding">{title}</h4>
      {profile && mode === "list" && <ProfileMenu profile={profile} />}
      {toolbar && toolbar}
    </nav>
  );
};
