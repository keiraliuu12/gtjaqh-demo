import { NavLink } from "react-router-dom";
import { Home, FileText, Users, LayoutDashboard, User } from "lucide-react";
import { cn } from "../utils";

const navItems = [
  { path: "/home", label: "首页", icon: Home },
  { path: "/reports", label: "研报", icon: FileText },
  { path: "/team", label: "研究团队", icon: Users },
  { path: "/dashboard", label: "可视化广场", icon: LayoutDashboard },
  { path: "/profile", label: "我的", icon: User },
];

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 pb-safe z-50 md:hidden">
      <div className="flex justify-around items-center h-14">
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors",
                isActive ? "text-brand" : "text-slate-500 hover:text-slate-900"
              )
            }
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px]">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 h-screen sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-brand-400 to-brand-600 rounded-lg flex items-center justify-center text-white font-bold">
          国
        </div>
        <span className="font-bold text-lg text-slate-800">机构服务平台</span>
      </div>
      <nav className="flex-1 px-4 space-y-2">
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                isActive
                  ? "bg-brand-50 text-brand font-medium"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )
            }
          >
            <Icon className="w-5 h-5" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
