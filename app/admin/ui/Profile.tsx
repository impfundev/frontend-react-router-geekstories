import { Link } from "react-router";
import type { Profile } from "../types";
import { api } from "~/api";

export const ProfileMenu = ({ profile }: { profile: Profile }) => {
  const handleLogout = () => {
    fetch(api.auth.logout, {
      method: "GET",
      credentials: "include",
    })
      .then((res) => {
        if (res.ok) window.location.href = "/admin/login/";
        else alert("Internal Server Error");
      })
      .catch((err) => alert("Internal Server Error"));
  };

  return (
    <nav className="min margin-bottom" id="profile_dropdown">
      <button className="border">
        <i>manage_accounts</i>
        <span>{profile.name ? profile.name : profile.username}</span>
      </button>
      <menu className="bottom no-wrap left right-align">
        <li>
          <Link to={`/admin/user/edit/${profile.id}`}>
            <i>settings</i>
            Profile
          </Link>
        </li>
        <li>
          <a onClick={handleLogout}>
            <i>logout</i>
            <span>Logout</span>
          </a>
        </li>
      </menu>
    </nav>
  );
};
