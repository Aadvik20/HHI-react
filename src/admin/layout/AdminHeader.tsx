import { Bell, UserCircle } from "lucide-react";

export default function AdminHeader() {
  return (
    <header className="flex h-20 items-center justify-between border-b bg-white px-6">

      <div>

        <h1 className="text-2xl font-bold">

          Dashboard

        </h1>

        <p className="text-sm text-slate-500">

          Welcome Back 👋

        </p>

      </div>

      <div className="flex items-center gap-5">

        <button className="relative">

          <Bell size={22} />

          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-red-500" />

        </button>

        <div className="flex items-center gap-3">

          <UserCircle size={38} />

          <div>

            <h3 className="font-semibold">

              Admin

            </h3>

            <p className="text-xs text-slate-500">

              Administrator

            </p>

          </div>

        </div>

      </div>

    </header>
  );
}