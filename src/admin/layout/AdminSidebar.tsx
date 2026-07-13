import {
  LayoutDashboard,
  FolderOpen,
  PlusCircle,
  LogOut,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menus = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/admin",
  },
  {
    name: "Resources",
    icon: FolderOpen,
    path: "/admin/resources",
  },
  {
    name: "Add Resource",
    icon: PlusCircle,
    path: "/admin/resources/add",
  },
];

export default function AdminSidebar() {
  return (
    <aside className="hidden w-72 bg-slate-900 text-white lg:block">

      <div className="border-b border-slate-700 p-6">

        <h2 className="text-2xl font-bold">

          CHHRR&D

        </h2>

        <p className="text-sm text-slate-400">

          Admin Panel

        </p>

      </div>

      <nav className="mt-6 space-y-2 px-3">

        {menus.map((menu) => {

          const Icon = menu.icon;

          return (
            <NavLink
              key={menu.path}
              to={menu.path}
              end={menu.path === "/admin"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 transition
                ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`
              }
            >
              <Icon size={20} />

              {menu.name}
            </NavLink>
          );
        })}

      </nav>

      <div className="absolute bottom-0 w-72 border-t border-slate-700 p-4">

        <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 hover:bg-slate-800">

          <LogOut size={20} />

          Logout

        </button>

      </div>

    </aside>
  );
}