import { Outlet } from "react-router-dom";
import { BottomNav, Sidebar } from "./Navigation";

export function Layout() {
  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden">
      <Sidebar />
      <main className="flex-1 pb-14 md:pb-0 overflow-hidden relative flex flex-col">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
