import { NavLink, Outlet } from "react-router-dom";
import { FaHome, FaTh, FaPlus, FaCog, FaSearch } from "react-icons/fa";

const navItems = [
  { path: "/home", label: "Home", icon: FaHome },
  { path: "/access-control", label: "Controls", icon: FaTh },
  { path: "/create", label: "Create", icon: FaPlus },
  { path: "/settings", label: "Settings", icon: FaCog },
  { path: "/search", label: "Search", icon: FaSearch },
];

export default function Layout() {
  return (
    <div className="layout">
      <aside className="sidebar" aria-label="Primary navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "sidebar-icon active" : "sidebar-icon"
              }
              aria-label={item.label}
            >
              <Icon />
            </NavLink>
          );
        })}
      </aside>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
