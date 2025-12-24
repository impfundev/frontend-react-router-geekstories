import { Link, useLocation } from "react-router";

const menu = [
  { title: "Home", href: "/admin/", icon: "home" },
  { title: "Posts", href: "/admin/posts/", icon: "article" },
  { title: "Tags", href: "/admin/tags/", icon: "sell" },
  { title: "Sites", href: "/admin/sites/", icon: "newsmode" },
  // { title: "Settings", href: "/admin/settings/", icon: "settings" },
];

export const Sidebar = () => {
  const activeRoute = useLocation();

  return (
    <nav className="left">
      <span className="space"></span>
      {menu.map((m, i) => (
        <Link
          key={i}
          className={`left-align ${
            m.href == activeRoute.pathname ||
            activeRoute.pathname.includes(m.href + "add") ||
            activeRoute.pathname.includes(m.href + "edit")
              ? "active"
              : ""
          }`}
          to={m.href}
          style={{ width: "100%" }}
        >
          <i>{m.icon}</i>
          <div>{m.title}</div>
        </Link>
      ))}
    </nav>
  );
};
