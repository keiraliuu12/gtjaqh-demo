import { useState } from "react";
import { Outlet } from "react-router-dom";
import { BottomNav, Sidebar } from "./Navigation";
import { Minus, Square, X, MoreHorizontal, Circle, Maximize2, Search, Star, ScanLine } from "lucide-react";
import { cn } from "../utils";

export function Layout() {
  const [isPcMode, setIsPcMode] = useState(false);

  return (
    <div className="min-h-screen bg-slate-200 flex items-center justify-center p-0 sm:p-4 md:p-8">
      {/* App Shell */}
      <div 
        className={cn(
          "bg-white overflow-hidden shadow-2xl flex flex-col relative transition-all duration-300",
          isPcMode 
            ? "w-full h-full sm:rounded-xl pc-mode" 
            : "w-full h-full sm:w-[375px] sm:h-[812px] sm:rounded-[2.5rem] border-[8px] border-slate-800"
        )}
      >
        {/* WeChat Mini Program Title Bar */}
        <div className="h-12 bg-[#f97316] shrink-0 flex items-center justify-between px-4 text-white z-50 relative select-none">
          <div className="flex-1 flex items-center">
            {!isPcMode && (
              <span className="font-medium text-sm mx-auto absolute left-1/2 -translate-x-1/2">
                国泰君安期货研究
              </span>
            )}
            {isPcMode && (
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-xs font-bold">国</div>
                <span className="font-medium text-sm">国泰君安期货研究</span>
              </div>
            )}
          </div>
          
          {/* Window Controls */}
          <div className="flex items-center gap-2">
            {isPcMode ? (
              // PC Window Controls
              <div className="flex items-center gap-4">
                <button className="hover:bg-white/20 p-1.5 rounded transition-colors">
                  <Minus className="w-4 h-4" />
                </button>
                <button 
                  className="hover:bg-white/20 p-1.5 rounded transition-colors"
                  onClick={() => setIsPcMode(false)}
                  title="切换到移动端"
                >
                  <Maximize2 className="w-4 h-4 rotate-90 scale-75" />
                </button>
                <button className="hover:bg-white/20 p-1.5 rounded transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              // Mobile Capsule Controls
              <div className="flex items-center bg-black/10 rounded-full border border-white/20 px-2 py-1 gap-2 backdrop-blur-md">
                <button className="hover:bg-white/20 rounded-full p-0.5 transition-colors">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
                <div className="w-px h-4 bg-white/20 mx-0.5" />
                <button 
                  className="hover:bg-white/20 rounded-full p-0.5 transition-colors"
                  onClick={() => setIsPcMode(true)}
                  title="切换到PC端"
                >
                  <Circle className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* PC Header */}
        {isPcMode && (
          <header className="h-16 bg-white border-b border-slate-200 shrink-0 flex items-center justify-between px-6 z-40">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-brand">
                <div className="w-8 h-8 bg-brand rounded-full flex items-center justify-center text-white font-bold text-lg">
                  国
                </div>
                <div className="font-bold text-xl tracking-tight">国泰君安期货</div>
              </div>
              <div className="w-px h-6 bg-slate-200" />
              <div className="text-lg text-slate-800">首页</div>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4 text-slate-400">
                <Search className="w-6 h-6 hover:text-brand cursor-pointer transition-colors" />
                <Star className="w-6 h-6 hover:text-brand cursor-pointer transition-colors" />
                <ScanLine className="w-6 h-6 hover:text-brand cursor-pointer transition-colors" />
              </div>
              <div className="w-px h-6 bg-slate-200" />
              <div className="flex items-center gap-4">
                <button className="w-10 h-10 rounded-full bg-brand text-white flex items-center justify-center text-sm font-medium hover:bg-brand-600 transition-colors">
                  登录
                </button>
                <button className="text-slate-600 text-sm font-medium hover:text-brand transition-colors">
                  注册
                </button>
              </div>
            </div>
          </header>
        )}

        {/* App Content */}
        <div className="flex-1 flex overflow-hidden relative bg-slate-50">
          <Sidebar />
          <main className="flex-1 pb-14 pc:pb-0 relative flex flex-col custom-scrollbar overflow-hidden bg-white pc:bg-transparent">
            <Outlet />
          </main>
          <BottomNav />
        </div>
      </div>
    </div>
  );
}
