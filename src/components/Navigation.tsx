import { NavLink } from "react-router-dom";
import { Home, CalendarDays, UserRound, Headset, CircleMinus } from "lucide-react";
import { cn } from "../utils";

const navItems = [
  { path: "/home", label: "首页", icon: Home },
  { path: "/reports", label: "研报", icon: CalendarDays },
  { path: "/team", label: "研究团队", icon: UserRound },
  { path: "/dashboard", label: "可视化广场", icon: Headset },
  { path: "/profile", label: "我的", icon: CircleMinus },
];

export function BottomNav() {
  return (
    <nav className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-200 pb-safe z-50 pc:hidden">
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
    <aside className="hidden pc:flex flex-col w-[120px] bg-white border-r border-slate-200 h-full sticky top-0 shrink-0">
      <nav className="flex-1 py-4 space-y-2">
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center justify-center gap-1.5 py-4 transition-all relative group",
                isActive
                  ? "text-brand"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon className={cn("w-6 h-6", isActive ? "text-brand" : "text-slate-400 group-hover:text-slate-600")} />
                <span className="text-sm">{label}</span>
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand rounded-r" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
