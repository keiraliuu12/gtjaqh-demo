import { useState } from "react";
import { Filter, X, FileText, MoreHorizontal, CircleDot } from "lucide-react";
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

const MOBILE_SECTORS = ["黑色成材", "宏观金融", "绿色金融", "农林产品", "贵金属有色", "能源化工", "策略研究", "资产配置", "金融工程", "其他领域", "战略"];
const MOBILE_VARIETIES = ["全选", "螺纹钢", "热轧卷板", "铁矿石", "动力煤", "焦煤", "焦炭", "锰硅", "硅铁", "原木", "废钢", "线材", "黑色金属"];

const MOCK_MOBILE_REPORTS = [
  {
    id: 1,
    title: "农产品月间价差合集20260626",
    type: "数据报告",
    time: "昨天 17:05",
    author: "谢义钦",
    level: "R3",
    image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Close-up%20of%20raw%20cotton%20bolls%20on%20a%20clean%20white%20background%2C%20high%20quality%20photography&image_size=landscape_4_3"
  },
  {
    id: 2,
    title: "农产品仓单合集20260626",
    type: "数据报告",
    time: "昨天 17:05",
    author: "谢义钦",
    level: "R3",
    image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Raw%20cotton%20bolls%20studio%20shot%20on%20white%20background&image_size=landscape_4_3"
  },
  {
    id: 3,
    title: "国泰君安期货-全国碳市场行情简报-20260626",
    type: "日报",
    time: "昨天 16:27",
    author: "唐惠斑",
    level: "R3",
    image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Abstract%203D%20yellow%20and%20orange%20bar%20chart%20on%20white%20background&image_size=landscape_4_3"
  },
  {
    id: 4,
    title: "电力市场：广东实时价格上升，新型储能目标进一步明确",
    type: "日报",
    time: "昨天 16:26",
    author: "唐惠斑",
    level: "R3",
    image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=3D%20stepped%20chart%20with%20orange%20and%20yellow%20layers%20on%20white%20background&image_size=landscape_4_3"
  },
  {
    id: 5,
    title: "全国碳市场：强预期与弱现实拉锯，市场等待趋势确认",
    type: "周报",
    time: "昨天 16:26",
    author: "唐惠斑",
    level: "R3",
    image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Stylized%203D%20data%20visualization%20chart%20on%20white%20surface&image_size=landscape_4_3"
  },
  {
    id: 6,
    title: "西风催籽渐平，菜油独领韧劲--2026年下半年菜系期货行情展望",
    type: "半年报",
    time: "昨天 13:31",
    author: "傅博",
    level: "R3",
    image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=A%20small%20green%20plant%20in%20a%20black%20pot%20next%20to%20a%20pile%20of%20black%20seeds%20on%20white%20background&image_size=landscape_4_3"
  },
  {
    id: 7,
    title: "白棉衔暖意，后市有升机---2026年下半年棉花期货行情展望",
    type: "半年报",
    time: "昨天 13:31",
    author: "傅博",
    level: "R3",
    image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Cotton%20plant%20on%20white%20background%20minimalist&image_size=landscape_4_3"
  }
];

export function Reports() {
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  
  // Mobile states
  const [activeSector, setActiveSector] = useState(MOBILE_SECTORS[0]);
  const [selectedVarieties, setSelectedVarieties] = useState<string[]>(["全选"]);
  
  const toggleVariety = (v: string) => {
    if (v === "全选") {
      setSelectedVarieties(["全选"]);
      return;
    }
    setSelectedVarieties(prev => {
      const newSelected = prev.includes(v) ? prev.filter(i => i !== v) : [...prev.filter(i => i !== "全选"), v];
      return newSelected.length === 0 ? ["全选"] : newSelected;
    });
  };

  return (
    <div className="flex flex-col pc:flex-row flex-1 relative overflow-hidden min-h-0">
      {/* ---------------- MOBILE VIEW ---------------- */}
      <div className="pc:hidden flex flex-col flex-1 w-full bg-white relative overflow-hidden min-h-0">
        <div className="flex flex-1 overflow-hidden">
          {/* Left Sidebar */}
          <div className="w-[85px] bg-[#f9f9f9] flex-shrink-0 overflow-y-auto custom-scrollbar pb-20">
            {MOBILE_SECTORS.map(sector => (
              <div 
                key={sector}
                onClick={() => setActiveSector(sector)}
                className={cn(
                  "py-4 px-2 text-center text-[13px] relative transition-colors cursor-pointer",
                  activeSector === sector ? "bg-white text-[#ef4444] font-medium" : "text-slate-600"
                )}
              >
                {activeSector === sector && (
                  <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#ef4444]" />
                )}
                {sector}
              </div>
            ))}
          </div>

          {/* Right Content */}
          <div className="flex-1 flex flex-col overflow-hidden bg-white">
            {/* Top Varieties (Multi-select) */}
            <div className="flex overflow-x-auto custom-scrollbar px-3 py-3 gap-2 shrink-0">
              {MOBILE_VARIETIES.map(v => {
                const isSelected = selectedVarieties.includes(v);
                return (
                  <button
                    key={v}
                    onClick={() => toggleVariety(v)}
                    className={cn(
                      "whitespace-nowrap px-3 py-1 rounded-full text-[13px] transition-colors shrink-0",
                      isSelected ? "bg-[#fef2f2] text-[#ef4444] font-medium" : "bg-[#f8fafc] text-slate-600"
                    )}
                  >
                    {v}
                  </button>
                )
              })}
            </div>

            {/* Reports List */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-8 pb-24 bg-white">
              {MOCK_MOBILE_REPORTS.map(report => (
                <div key={report.id} className="flex gap-4 border-b border-slate-100/50 pb-6 last:border-0">
                  <div className="flex-1 min-w-0 flex flex-col">
                    <h3 className="text-[15px] text-slate-800 leading-snug mb-4 line-clamp-2">
                      {report.title}
                    </h3>
                    
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-auto">
                      <span className="text-[#f97316] shrink-0">
                        {report.type}
                      </span>
                      <span className="shrink-0">{report.time}</span>
                      <span className="truncate">{report.author}</span>
                      <span className="shrink-0 text-slate-300 mx-px">|</span>
                      <span className="shrink-0">{report.level}</span>
                    </div>
                  </div>
                  {/* Image */}
                  <div className="w-[90px] h-[65px] rounded-md bg-slate-50 shrink-0 overflow-hidden">
                     <img src={report.image} alt="" className="w-full h-full object-cover" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Filter Button */}
        <button 
          onClick={() => setShowMobileFilter(true)}
          className="absolute right-4 bottom-24 w-12 h-12 bg-[#ef4444]/90 backdrop-blur-sm rounded-full shadow-lg shadow-red-500/30 flex flex-col items-center justify-center text-white z-20 transition-transform active:scale-95"
        >
          <Filter className="w-4 h-4 mb-0.5" />
          <span className="text-[10px] font-medium">筛选</span>
        </button>

        {/* Bottom Filter Modal */}
        {showMobileFilter && (
          <div className="absolute inset-0 z-50 flex flex-col justify-end">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={() => setShowMobileFilter(false)} />
            <div className="bg-white rounded-t-2xl z-10 flex flex-col max-h-[85vh] animate-in slide-in-from-bottom duration-300">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 border-b border-slate-100 shrink-0">
                <button className="text-slate-500 text-[15px]">重置</button>
                <h3 className="font-bold text-[16px] text-slate-800">报告筛选</h3>
                <button className="text-[#ef4444] text-[15px] font-medium" onClick={() => setShowMobileFilter(false)}>确定</button>
              </div>
              
              {/* Modal Body */}
              <div className="p-4 overflow-y-auto custom-scrollbar flex-1 space-y-6">
                {/* 报告类型 */}
                <div>
                  <h4 className="font-bold text-[14px] text-slate-800 mb-3">报告类型</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {["全部", ...REPORT_TYPES].map((type, idx) => (
                      <button key={type} className={cn(
                        "py-2 text-[12px] rounded-lg transition-colors truncate px-1",
                        idx === 0 ? "bg-[#fef2f2] text-[#ef4444] font-medium" : "bg-[#f8fafc] text-slate-600"
                      )}>
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 报告日期 */}
                <div>
                  <h4 className="font-bold text-[14px] text-slate-800 mb-3">报告日期</h4>
                  <div className="grid grid-cols-4 gap-2 mb-3">
                    {["全部", "近一年", "近两年", "近三年"].map((range, idx) => (
                      <button key={range} className={cn(
                        "py-2 text-[12px] rounded-lg transition-colors",
                        idx === 0 ? "bg-[#fef2f2] text-[#ef4444] font-medium" : "bg-[#f8fafc] text-slate-600"
                      )}>
                        {range}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-[#f8fafc] py-2 text-center text-[13px] text-slate-400 rounded-lg">开始日期</div>
                    <span className="text-slate-400">-</span>
                    <div className="flex-1 bg-[#f8fafc] py-2 text-center text-[13px] text-slate-400 rounded-lg">结束日期</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ---------------- PC VIEW (Original) ---------------- */}
      {/* Mobile Filter Header (Hidden in new structure, keeping PC sidebar) */}
      
      {/* Filter Sidebar */}
      <aside className={cn(
        "hidden pc:flex bg-white border-r border-slate-200 w-80 flex-shrink-0 overflow-y-auto custom-scrollbar flex-col"
      )}>
        <div className="p-6 space-y-8">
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
      <main className="hidden pc:flex flex-col flex-1 overflow-y-auto bg-slate-50/50 p-6 custom-scrollbar">
        <div className="flex items-center gap-2 mb-6">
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
