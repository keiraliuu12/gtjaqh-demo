import { Outlet } from "react-router-dom";
import { BottomNav, Sidebar } from "./Navigation";

export function Layout() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="flex-1 pb-14 md:pb-0 overflow-x-hidden">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
