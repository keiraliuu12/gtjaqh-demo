import { useState } from "react";
import { Search, Crown, Diamond, Calendar, BarChart2, BookOpen, Building2, Package, Headphones, ChevronRight } from "lucide-react";
import { cn } from "../utils";

const quickLinks = [
  { icon: Crown, label: "咨询服务" },
  { icon: Diamond, label: "VIP研报" },
  { icon: Calendar, label: "周度观点" },
  { icon: BarChart2, label: "商品指数" },
  { icon: BookOpen, label: "研报合集" },
  { icon: Building2, label: "产业调研" },
  { icon: Package, label: "交割服务" },
  { icon: Headphones, label: "语音播报" },
];

const recommendTabs = ["最新研报", "研究路演", "市场活动", "语音播报", "本周概览", "我的订阅"];

export function Home() {
  const [activeTab, setActiveTab] = useState("最新研报");

  return (
    <div className="pb-8">
      {/* Mobile Search Bar */}
      <div className="pc:hidden p-3 bg-white sticky top-0 z-10 border-b border-slate-100">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="请输入标题关键词" 
            className="w-full bg-slate-100 rounded-full py-2 pl-9 pr-12 text-sm focus:outline-none" 
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-500 border-l border-slate-300 pl-3">
            搜索
          </div>
        </div>
      </div>

      {/* Banner */}
      <div className="px-3 pc:px-8 py-4">
        <div className="bg-gradient-to-r from-orange-400 to-orange-500 rounded-xl p-6 text-white shadow-lg relative overflow-hidden h-32 pc:h-40 flex items-center">
          <div className="absolute right-0 top-0 bottom-0 opacity-20 pointer-events-none">
            <div className="w-64 h-64 bg-white rounded-full -translate-y-1/2 translate-x-1/4" />
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl pc:text-5xl font-bold tracking-wider italic drop-shadow-md">今日晨报</h2>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="px-3 pc:px-8 mb-6">
        <div className="bg-white rounded-xl shadow-sm p-4 pc:p-6 flex flex-wrap pc:flex-nowrap justify-between gap-y-6">
          {quickLinks.map((link, idx) => (
            <div key={idx} className="w-1/4 pc:w-auto flex flex-col items-center justify-center gap-2 cursor-pointer group">
              <link.icon className="w-6 h-6 pc:w-8 pc:h-8 text-slate-700 group-hover:text-brand transition-colors" />
              <span className="text-xs pc:text-sm text-slate-600 font-medium group-hover:text-brand">{link.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 近期推荐 */}
      <div className="px-3 pc:px-8 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1.5 h-5 bg-brand rounded-full" />
          <h3 className="text-lg font-bold text-slate-800">近期推荐</h3>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 px-2 pc:px-4">
            <div className="flex overflow-x-auto custom-scrollbar">
              {recommendTabs.map(tab => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "whitespace-nowrap px-4 py-3 text-sm font-medium transition-colors relative",
                    activeTab === tab ? "text-brand" : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  {tab}
                  {activeTab === tab && (
                    <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-brand rounded-t-full" />
                  )}
                </button>
              ))}
            </div>
            <div className="hidden pc:flex items-center gap-1 text-sm text-brand pl-4 shrink-0 cursor-pointer">
              更多 <ChevronRight className="w-4 h-4" />
            </div>
          </div>
          
          <div className="p-4 pc:p-6">
            <div className="grid grid-cols-1 pc:grid-cols-3 gap-4 pc:gap-8">
              {[
                "【国泰君安期货金融与量化】下半年货币政策和汇率市场怎么看步入高利率观察期——金融...",
                "【国泰君安期货晨报】能源价格中枢继续下移，中盘股持续上行——日报20260626",
                "【国泰君安期货有色与新材料（铂钯）】利率端压制仍存，铂钯承压运行——日报202606...",
                "【国泰君安期货黑色建材（铁矿）】全球铁矿发运报告——数据报告20260626",
                "【国泰君安期货有色与新材料（新能源金属）】去库放缓且宏观预期偏负面，碳酸锂领跌...",
                "【国泰君安期货金融与量化】股市表现分化，债市关注隔夜逆回购——日报20260626"
              ].map((title, i) => (
                <div key={i} className="group cursor-pointer flex flex-col justify-between">
                  <h4 className="font-bold text-slate-800 text-sm leading-snug mb-3 group-hover:text-brand transition-colors pc:line-clamp-2">
                    {title}
                  </h4>
                  <div className="text-xs text-slate-400 mt-auto">2026年06月26日</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 大家都在看 (Mobile) */}
      <div className="px-3 pc:hidden mb-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1.5 h-5 bg-brand rounded-full" />
          <h3 className="text-lg font-bold text-slate-800">大家都在看</h3>
          <span className="text-sm text-slate-400 ml-auto">查看全部</span>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-4">
           <div className="flex items-center justify-between border-b border-slate-100 mb-4 pb-2">
              <span className="text-sm font-bold text-brand relative after:absolute after:-bottom-2.5 after:left-0 after:right-0 after:h-0.5 after:bg-brand">最新研报</span>
              <span className="text-sm text-slate-500">语音播报</span>
              <span className="text-sm text-slate-500">本周概览</span>
           </div>
           <div className="space-y-4">
             {[
               { title: "【国泰君安期货能源化工】美国希望伊朗纳入美元体系，化工跟随原油震荡寻底——日报20260625", author: "李云旭 杨晓宇" },
               { title: "【国泰君安期货晨报】能源价格持续回调，中小盘股迎来反弹——日报20260625", author: "仲鼎" },
               { title: "【国泰君安期货有色与新材料（工业硅）】6月新疆硅产业链调研快报（一）", author: "郑非凡" }
             ].map((item, i) => (
               <div key={i} className="border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                 <h4 className="font-bold text-slate-800 text-sm mb-2 leading-snug">
                   {item.title}
                 </h4>
                 <div className="flex items-center justify-between text-xs text-slate-400">
                   <span>{item.author}</span>
                   <span>2026-06-25</span>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </div>

      {/* 国泰君安商品指数 (PC) */}
      <div className="hidden pc:block px-8 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1.5 h-5 bg-brand rounded-full" />
          <h3 className="text-lg font-bold text-slate-800">国泰君安商品指数</h3>
          <span className="text-sm text-brand ml-2 cursor-pointer flex items-center">更多 <ChevronRight className="w-4 h-4" /></span>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 h-48 flex items-center justify-center text-slate-400 border border-slate-100">
          指数图表区域 (ECharts)
        </div>
      </div>
    </div>
  );
}
