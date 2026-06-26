import { useState } from "react";
import { Search, Eye, Star, Download, Menu, X, ChevronRight, ChevronDown, LayoutDashboard } from "lucide-react";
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

export function Dashboard() {
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);
  const [activeTopTab, setActiveTopTab] = useState("共享看板");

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
    <div className="flex flex-col h-full max-h-screen">
      {/* Top Navigation */}
      <header className="bg-white border-b border-slate-200 p-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-4">
          <button onClick={() => setShowMobileSidebar(true)} className="md:hidden p-2 -ml-2 text-slate-600">
            <Menu className="w-5 h-5" />
          </button>
          <div className="hidden md:flex items-center gap-2 font-bold text-lg text-slate-800">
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

        <div className="w-8 md:w-48" /> {/* Spacer */}
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        {/* Mobile Overlay */}
        {showMobileSidebar && (
          <div 
            className="fixed inset-0 bg-slate-900/50 z-[50] md:hidden backdrop-blur-sm transition-opacity"
            onClick={() => setShowMobileSidebar(false)}
          />
        )}
        
        {/* Left Sidebar */}
        <aside className={cn(
          "bg-white border-r border-slate-200 w-64 flex-shrink-0 flex flex-col transition-transform duration-300 z-[60] md:z-40",
          "fixed md:static inset-y-0 left-0 h-full",
          showMobileSidebar ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}>
          <div className="p-4 flex justify-between items-center border-b border-slate-100 bg-brand-50">
            <h2 className="font-bold text-brand flex items-center gap-2">
              <div className="w-1.5 h-4 bg-brand rounded-full" />
              国泰君安期货
            </h2>
            <button onClick={() => setShowMobileSidebar(false)} className="md:hidden p-1 text-slate-500 hover:bg-slate-200 rounded">
              <X className="w-4 h-4" />
            </button>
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
        <main className="flex-1 overflow-y-auto bg-slate-50 p-4 md:p-6 custom-scrollbar flex flex-col">
          {/* Breadcrumb & Search */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-1 h-4 bg-brand rounded-full" />
              <span className="font-bold text-slate-800">共享看板</span>
              <span className="text-slate-400">/</span>
              <span className="text-brand font-medium">其他 - 农产品 - 白糖 - 默认</span>
            </div>
            
            <div className="flex items-center gap-3">
              <button className="bg-brand text-white px-6 py-1.5 rounded-lg text-sm font-medium hover:bg-brand-600 transition-colors">
                默认
              </button>
              <div className="relative w-full md:w-64">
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

          {/* Charts Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6">
            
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
