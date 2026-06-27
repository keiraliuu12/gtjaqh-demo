import { useState } from "react";
import { 
  Search, Eye, Star, Download, Menu, X, ChevronRight, ChevronDown, LayoutDashboard,
  Sprout, Droplets, Flame, Box, Gem, Globe, Landmark, CircleDot, TrendingUp, ArrowLeft,
  Filter
} from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { cn } from "../utils";

// Mock Data
const IMPORT_DATA = [
  { name: "2020-1月", value: 1200000 },
  { name: "2021-4月", value: 4500000 },
  { name: "2022-7月", value: 3800000 },
  { name: "2023-10月", value: 4200000 },
  { name: "2025-1月", value: 5000000 },
  { name: "2025-12月", value: 4800000 },
];

const GLOBAL_SUGAR_DATA = [
  { year: "2013", production: 170000, consumption: 165000 },
  { year: "2015", production: 172000, consumption: 167000 },
  { year: "2017", production: 190000, consumption: 171000 },
  { year: "2019", production: 165000, consumption: 169000 },
  { year: "2021", production: 180000, consumption: 175000 },
  { year: "2023", production: 182000, consumption: 178000 },
  { year: "2025", production: 192000, consumption: 185000 },
];

const DCE_VOLATILITY_DATA = [
  { date: "2026-01-16", value: 38 },
  { date: "2026-02-09", value: 45 },
  { date: "2026-03-11", value: 68 },
  { date: "2026-04-02", value: 35 },
  { date: "2026-04-27", value: 32 },
  { date: "2026-05-22", value: 25 },
  { date: "2026-06-15", value: 30 },
];

const TREE_DATA = [
  { title: "全部内容", type: "node", expanded: false },
  { 
    title: "其他", 
    type: "folder", 
    expanded: true,
    children: [
      { 
        title: "农产品", 
        type: "folder", 
        expanded: true,
        children: [
          { title: "白糖", type: "folder", expanded: true, children: [{ title: "默认", type: "node", active: true }] },
          { title: "豆粕", type: "folder", expanded: false },
          { title: "大豆", type: "folder", expanded: false },
          { title: "豆油", type: "folder", expanded: false },
          { title: "生猪", type: "folder", expanded: false },
          { title: "玉米", type: "folder", expanded: false },
          { title: "棕榈油", type: "folder", expanded: false },
          { title: "棉花", type: "folder", expanded: false },
          { title: "菜系", type: "folder", expanded: false },
          { title: "鸡蛋", type: "folder", expanded: false },
        ]
      },
      { title: "能化", type: "folder", expanded: false },
      { title: "能源", type: "folder", expanded: false },
    ]
  }
];

const SHARED_PORTAL_ITEMS = [
  { name: "农产品看板", icon: Sprout, iconColor: "text-green-500" },
  { name: "能化看板", icon: Droplets, iconColor: "text-blue-500" },
  { name: "能源看板", icon: Flame, iconColor: "text-orange-500" },
  { name: "黑色看板", icon: Box, iconColor: "text-slate-600" },
  { name: "贵金属看板", icon: Gem, iconColor: "text-yellow-600" },
  { name: "宏观看板", icon: Globe, iconColor: "text-indigo-500" },
  { name: "金融看板", icon: Landmark, iconColor: "text-cyan-500" },
];

const MACRO_SECTION = [];

const AGRI_VARIETIES = ["白糖", "豆粕", "大豆", "豆油", "生猪", "玉米", "棕榈油", "棉花", "菜系", "鸡蛋", "其他"];

export function Dashboard() {
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);
  const [activeTopTab, setActiveTopTab] = useState("共享看板");
  const [selectedPortalItem, setSelectedPortalItem] = useState<string | null>(null);

  const SharedDashboardPortal = () => (
    <div className="flex flex-col gap-10 py-4 px-2">
      {/* Top Grid */}
      <div className="grid grid-cols-4 gap-y-8 gap-x-2">
        {SHARED_PORTAL_ITEMS.map(item => (
          <div 
            key={item.name} 
            className="flex flex-col items-center gap-2.5 cursor-pointer active:opacity-70 transition-opacity"
            onClick={() => {
              if (item.name === "农产品看板") {
                setSelectedPortalItem(item.name);
              }
            }}
          >
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm bg-white border border-slate-50">
               <item.icon className={cn("w-7 h-7", item.iconColor)} />
            </div>
            <span className="text-[11px] text-slate-600 text-center font-medium leading-tight px-0.5">
              {item.name}
            </span>
          </div>
        ))}
      </div>
      
      {/* Bottom Grid */}
      {MACRO_SECTION.length > 0 && (
        <div className="grid grid-cols-4 gap-y-8 gap-x-2">
          {MACRO_SECTION.map(item => (
            <div key={item.name} className="flex flex-col items-center gap-2.5">
              <div className="w-11 h-11 rounded-xl bg-red-500 flex items-center justify-center text-white shadow-md shadow-red-100">
                <item.icon className="w-6 h-6" />
              </div>
              <span className="text-[11px] text-slate-600 text-center font-medium leading-tight px-0.5">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderTree = (nodes: any[], level = 0) => {
    return nodes.map((node, idx) => (
      <div key={`${node.title}-${idx}`} className="flex flex-col">
        <div 
          className={cn(
            "flex items-center gap-1.5 py-1.5 px-2 cursor-pointer transition-colors rounded-md",
            node.active ? "bg-brand-50 text-brand font-medium" : "text-slate-600 hover:bg-slate-100",
            level > 0 && "ml-4"
          )}
        >
          {node.type === "folder" ? (
            node.expanded ? <ChevronDown className="w-3.5 h-3.5 shrink-0" /> : <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          ) : (
            <div className="w-3.5 h-3.5 shrink-0" />
          )}
          <span className="text-sm truncate">{node.title}</span>
        </div>
        {node.expanded && node.children && (
          <div>{renderTree(node.children, level + 1)}</div>
        )}
      </div>
    ));
  };

  return (
    <div className="flex flex-col flex-1 min-h-0 relative overflow-hidden">
      {/* Top Navigation */}
      <header className="bg-white border-b border-slate-200 p-4 flex items-center justify-between z-20 shrink-0">
        <div className="flex items-center gap-4">
          <div className="hidden pc:flex items-center gap-2 font-bold text-lg text-slate-800">
            <LayoutDashboardIcon className="w-5 h-5 text-brand" />
            可视化广场
          </div>
        </div>

        <div className="flex-1 max-w-xl mx-auto flex items-center justify-center gap-4">
          <div className="flex bg-slate-100 p-1 rounded-lg">
            {["我的看板", "共享看板"].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTopTab(tab)}
                className={cn(
                  "px-6 py-1.5 text-sm font-medium rounded-md transition-all",
                  activeTopTab === tab ? "bg-brand text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="w-8 pc:w-48" /> {/* Spacer */}
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        {/* Left Sidebar (Only visible in PC) */}
        <aside className="hidden pc:flex bg-white border-r border-slate-200 w-64 flex-shrink-0 flex-col z-40 sticky inset-y-0 left-0 h-full">
          <div className="p-4 flex justify-between items-center border-b border-slate-100 bg-brand-50">
            <h2 className="font-bold text-brand flex items-center gap-2">
              <div className="w-1.5 h-4 bg-brand rounded-full" />
              国泰君安期货
            </h2>
          </div>
          
          <div className="p-3 border-b border-slate-100">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="请输入看板名称" 
                className="w-full bg-slate-50 border border-slate-200 rounded-md py-1.5 pl-9 pr-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-2 custom-scrollbar">
            {renderTree(TREE_DATA)}
          </div>
        </aside>

        {/* Main Dashboard Area */}
        <main className="flex-1 overflow-y-auto bg-slate-50 pc:p-6 custom-scrollbar flex flex-col min-h-0">
          {activeTopTab === "共享看板" && !selectedPortalItem && (
            <div className="pc:hidden p-4">
              <SharedDashboardPortal />
            </div>
          )}

          <div className={cn(
            "flex flex-col flex-1 p-4 pc:p-0", 
            (activeTopTab === "共享看板" && !selectedPortalItem) && "hidden pc:flex"
          )}>
            {/* Breadcrumb & Search / Mobile Horizontal Filter */}
            <div className="mb-4 pc:mb-6 flex flex-col gap-3">
              {/* Mobile Horizontal Filter & Search (Only in mobile detail view) */}
              <div className="pc:hidden flex flex-col gap-3">
                <div className="flex items-center bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  {(selectedPortalItem && activeTopTab === "共享看板") && (
                    <button 
                      onClick={() => setSelectedPortalItem(null)}
                      className="px-3 py-4 text-slate-400 border-r border-slate-100 active:bg-slate-50 shrink-0"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                  )}
                  <div className="flex overflow-x-auto custom-scrollbar gap-2 px-3 py-3 items-center">
                    {AGRI_VARIETIES.map(v => (
                      <button
                        key={v}
                        className={cn(
                          "whitespace-nowrap px-3 py-1 rounded-full text-[13px] transition-colors shrink-0",
                          v === "白糖" ? "bg-brand text-white" : "bg-slate-50 text-slate-600 active:bg-slate-100"
                        )}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mobile Search Bar */}
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="请输入看板名称" 
                    className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-[13px] focus:outline-none focus:ring-1 focus:ring-brand shadow-sm"
                  />
                </div>
              </div>

              {/* PC Breadcrumb & Search */}
              <div className="hidden pc:flex pc:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-1 h-4 bg-brand rounded-full" />
                  <span className="font-bold text-slate-800">{activeTopTab}</span>
                  <span className="text-slate-400">/</span>
                  <span className="text-brand font-medium">
                    {activeTopTab === "我的看板" ? "默认看板 - 全球视角" : "其他 - 农产品 - 白糖 - 默认"}
                  </span>
                </div>
                
                <div className="flex items-center gap-3">
                  <button className="bg-brand text-white px-6 py-1.5 rounded-lg text-sm font-medium hover:bg-brand-600 transition-colors">
                    默认
                  </button>
                  <div className="relative w-full pc:w-64">
                    <input 
                      type="text" 
                      placeholder="请输入" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg py-1.5 pl-3 pr-10 text-sm focus:outline-none focus:ring-1 focus:ring-brand"
                    />
                    <button className="absolute right-0 top-0 bottom-0 bg-brand text-white px-3 rounded-r-lg hover:bg-brand-600 flex items-center justify-center">
                      <Search className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 pc:gap-6">
              
              {/* Chart 1 */}
              <ChartCard title="累计进口" subtitle="进口数量:累计值" source="海关总署,国泰君安期货研究">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={IMPORT_DATA} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dx={-10} tickFormatter={val => val.toLocaleString()} />
                    <Tooltip cursor={{ fill: '#f1f5f9' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Legend iconType="square" wrapperStyle={{ fontSize: '12px', top: -10 }} />
                    <Bar dataKey="value" name="进口数量:累计值" fill="#0369a1" radius={[2, 2, 0, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>

              {/* Chart 2 */}
              <ChartCard title="单月进口" subtitle="进口数量:食糖:当月值" source="海关总署,国泰君安期货研究">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={IMPORT_DATA} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dx={-10} tickFormatter={val => val.toLocaleString()} />
                    <Tooltip cursor={{ fill: '#f1f5f9' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Legend iconType="square" wrapperStyle={{ fontSize: '12px', top: -10 }} />
                    <Bar dataKey="value" name="进口数量:食糖:当月值" fill="#0369a1" radius={[2, 2, 0, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>

              {/* Chart 3 */}
              <ChartCard title="全球食糖供需对比" source="美国农业部,国泰君安期货研究">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={GLOBAL_SUGAR_DATA} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dx={-10} tickFormatter={val => val.toLocaleString()} domain={['dataMin - 5000', 'auto']} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Legend iconType="plainline" wrapperStyle={{ fontSize: '12px', top: -10 }} />
                    <Line type="monotone" dataKey="production" name="全球糖:产量" stroke="#0f172a" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                    <Line type="monotone" dataKey="consumption" name="全球糖:总消费量" stroke="#ef4444" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                  </LineChart>
                </ResponsiveContainer>
              </ChartCard>

              {/* Chart 4 */}
              <ChartCard title="DCE: 焦煤: 期货期权合约: 09合约: 认沽加权平均隐含波动率 (日)" className="xl:col-span-2">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={DCE_VOLATILITY_DATA} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dx={-10} domain={[20, 70]} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Legend iconType="plainline" wrapperStyle={{ fontSize: '12px', top: -10 }} />
                    <Line type="monotone" dataKey="value" name="DCE: 焦煤: 期货期权合约: 09合约: 认沽加权平均隐含波动率 (日)" stroke="#0284c7" strokeWidth={2} dot={false} activeDot={{ r: 5 }} />
                  </LineChart>
                </ResponsiveContainer>
              </ChartCard>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

// LayoutDashboardIcon since it's not exported directly if not imported
function LayoutDashboardIcon(props: any) {
  return <LayoutDashboard {...props} />;
}

// Chart Card Wrapper Component
function ChartCard({ title, subtitle, source, children, className }: any) {
  return (
    <div className={cn("bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col hover:shadow-md transition-shadow", className)}>
      <div className="p-4 border-b border-slate-100 flex justify-between items-start gap-4">
        <div>
          <h3 className="font-bold text-slate-800 text-sm leading-tight">{title}</h3>
          {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-1.5 text-slate-400 shrink-0">
          <button className="p-1.5 hover:bg-slate-100 hover:text-brand rounded transition-colors" title="查看"><Eye className="w-4 h-4" /></button>
          <button className="p-1.5 hover:bg-slate-100 hover:text-brand rounded transition-colors" title="收藏"><Star className="w-4 h-4" /></button>
          <button className="p-1.5 hover:bg-slate-100 hover:text-brand rounded transition-colors" title="下载"><Download className="w-4 h-4" /></button>
        </div>
      </div>
      
      <div className="p-4 flex-1 min-h-[300px] relative">
        <div className="absolute top-2 right-4 text-xs text-slate-400">吨 / 千吨 / 百分比</div>
        {children}
      </div>
      
      {source && (
        <div className="px-4 py-2 bg-slate-50/50 border-t border-slate-100 text-xs text-slate-400 rounded-b-xl">
          {source}
        </div>
      )}
    </div>
  );
}
