import { useState } from "react";
import { Filter, X, FileText } from "lucide-react";
import { cn } from "../utils";

const SECTORS = ["黑色建材", "宏观金融", "绿色金融", "农林产品", "贵金属有色", "能源化工", "策略研究", "资产配置", "金融工程", "其他领域", "战略"];
const REPORT_TYPES = ["合集", "日报", "周报", "观点精粹", "月报", "行情快评", "半年报", "市场调研", "年报", "热点追踪", "专题研究", "数据报告", "板块分析", "付费研报", "其他"];
const TIME_RANGES = ["今天", "一周内", "一月内", "三月内", "半年内", "一年内"];

const MOCK_REPORTS = [
  { id: 1, title: "西风催籽渐平，菜油独领韧劲---2026年下半年菜系期货行情展望", type: "半年报", category: "农林产品", author: "傅博", rating: "R3", time: "13:31", date: "2026-06-26" },
  { id: 2, title: "白棉衔暖意，后市有升机---2026年下半年棉花期货行情展望", type: "半年报", category: "农林产品", author: "傅博", rating: "R3", time: "13:31", date: "2026-06-26" },
  { id: 3, title: "政策与市场双轮驱动，周期拐点将现---2026年下半年生猪期货年度行情展望", type: "半年报", category: "农林产品", author: "吴昊", rating: "R3", time: "13:31", date: "2026-06-26" },
  { id: 4, title: "弱现实筑底，强预期蓄势---2026年油脂半年度行情展望", type: "半年报", category: "农林产品", author: "李秀钰", rating: "R3", time: "13:31", date: "2026-06-26" },
  { id: 5, title: "国泰君安期货-欧盟碳市场行情简报-20260626", type: "日报", category: "绿色金融", author: "唐惠斑", rating: "R3", time: "13:13", date: "2026-06-26" },
  { id: 6, title: "美国大豆玉米主产区天气跟踪展望20260626", type: "其他", category: "农林产品", author: "谢义钦", rating: "R3", time: "13:13", date: "2026-06-26" },
];

export function Reports() {
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  return (
    <div className="flex flex-col md:flex-row h-full max-h-screen">
      {/* Mobile Filter Header */}
      <div className="md:hidden bg-white p-4 flex justify-between items-center border-b border-slate-200 sticky top-0 z-10">
        <h1 className="font-bold text-lg text-slate-800">研报品种</h1>
        <button 
          onClick={() => setShowMobileFilter(true)}
          className="flex items-center gap-2 text-brand font-medium bg-brand-50 px-3 py-1.5 rounded-full"
        >
          <Filter className="w-4 h-4" />
          筛选
        </button>
      </div>

      {/* Filter Sidebar */}
      <aside className={cn(
        "bg-white/95 backdrop-blur-xl border-r border-slate-200 w-full md:w-80 flex-shrink-0 overflow-y-auto custom-scrollbar transition-transform duration-300 z-[60] md:z-40",
        "fixed md:static inset-0 h-full",
        showMobileFilter ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        <div className="p-4 md:p-6 space-y-8">
          <div className="flex justify-between items-center md:hidden">
            <h2 className="font-bold text-lg">筛选条件</h2>
            <button onClick={() => setShowMobileFilter(false)} className="p-2 text-slate-500 bg-slate-100 rounded-full">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 研报板块 */}
          <section>
            <h3 className="flex items-center gap-2 text-brand font-bold mb-4 bg-brand-50/50 p-2 rounded-lg">
              <div className="w-1 h-4 bg-brand rounded-full" />
              研报板块
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {SECTORS.map(sector => (
                <label key={sector} className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 text-brand rounded border-slate-300 focus:ring-brand accent-brand cursor-pointer" />
                  <span className="text-sm text-slate-600 group-hover:text-slate-900">{sector}</span>
                </label>
              ))}
            </div>
          </section>

          {/* 报告类型 */}
          <section>
            <h3 className="flex items-center gap-2 text-brand font-bold mb-4 bg-brand-50/50 p-2 rounded-lg">
              <div className="w-1 h-4 bg-brand rounded-full" />
              报告类型
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {REPORT_TYPES.map(type => (
                <label key={type} className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 text-brand rounded border-slate-300 focus:ring-brand accent-brand cursor-pointer" />
                  <span className="text-sm text-slate-600 group-hover:text-slate-900">{type}</span>
                </label>
              ))}
            </div>
          </section>

          {/* 发布时间 */}
          <section>
            <h3 className="flex items-center gap-2 text-brand font-bold mb-4 bg-brand-50/50 p-2 rounded-lg">
              <div className="w-1 h-4 bg-brand rounded-full" />
              发布时间
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {TIME_RANGES.map(range => (
                <label key={range} className="flex items-center gap-2 cursor-pointer group">
                  <input type="radio" name="timeRange" className="w-4 h-4 text-brand border-slate-300 focus:ring-brand accent-brand cursor-pointer" />
                  <span className="text-sm text-slate-600 group-hover:text-slate-900">{range}</span>
                </label>
              ))}
            </div>
          </section>

          <button className="w-full py-3 border border-brand text-brand rounded-xl font-medium hover:bg-brand-50 transition-colors">
            重置
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-slate-50/50 p-4 md:p-6 custom-scrollbar">
        <div className="hidden md:flex items-center gap-2 mb-6">
          <div className="w-8 h-8 rounded-lg bg-brand-100 flex items-center justify-center text-brand">
            <FileText className="w-4 h-4" />
          </div>
          <h1 className="text-xl font-bold text-slate-800">研报品种</h1>
          <span className="text-slate-400 text-sm ml-2">展示所有研报品种</span>
        </div>

        <div className="space-y-4">
          {MOCK_REPORTS.map((report) => (
            <div key={report.id} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-brand-200 transition-all cursor-pointer group flex flex-col sm:flex-row gap-4">
              {/* Type Badge */}
              <div className="w-full sm:w-24 h-14 sm:h-auto border border-brand-200 rounded-xl flex items-center justify-center text-brand font-medium shrink-0 group-hover:bg-brand group-hover:text-white transition-colors">
                {report.type}
              </div>
              
              {/* Content */}
              <div className="flex-1 flex flex-col justify-between">
                <h2 className="text-base font-bold text-slate-800 leading-snug mb-3 group-hover:text-brand transition-colors line-clamp-2">
                  {report.title}
                </h2>
                
                <div className="flex flex-wrap items-center justify-between gap-3 mt-auto">
                  <span className="text-xs text-slate-500 border border-slate-200 px-2 py-1 rounded-md">
                    {report.category}
                  </span>
                  
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span>{report.author}</span>
                    <span className="font-mono">{report.rating}</span>
                    <span className="font-mono">{report.time}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
