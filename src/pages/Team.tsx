import { useState } from "react";
import { Search, UserPlus, Share, ChevronRight, Menu } from "lucide-react";
import { cn } from "../utils";

const TEAMS = ["分析师团队", "我的关注", "黑色金属", "农产品", "有色及贵金属", "绿色金融与...", "能源化工", "资产配置", "金融工程"];

const ANALYSTS = [
  { id: 1, name: "李亚飞", title: "首席分析师", active: true },
  { id: 2, name: "刘豫武", title: "高级分析师", active: false },
  { id: 3, name: "金园园", title: "联系人", active: false },
  { id: 4, name: "樊园园", title: "分析师", active: false },
];

const TABS = ["观点追踪", "研究报告", "实时快评", "策略研究", "数据看板", "直播路演"];

const LOGIC_TAGS = ["螺纹钢", "热轧卷板", "原木", "废钢"];

const MOCK_VIEWS = [
  { id: 1, date: "2026-06-26", type: "研报", title: "硅铁：成本底部支撑，价格宽幅震荡 锰硅：板块情绪共振，关注矿端变动 20260626", content: "【基本面跟踪】【趋势强度】硅铁趋势强度：0；锰硅趋势强度：0【行业新闻】铁合金在线：伊丽莎白（PE）港口发生火灾事故引起市场强烈关注，今日部分锰矿山发布装船延期通知，6-7月该港口部分锰矿数..." },
  { id: 2, date: "2026-06-26", type: "研报", title: "螺纹钢：宽幅震荡 热轧卷板：宽幅震荡", content: "钢联周度：产量降，库存增，表需降；钢协数据：粗钢日产增，库存同比增；钢材出口环比增，同比降。钢联、钢协数据。(摘要为系统自动生成，仅供参考，请以正文阐述为准)" },
  { id: 3, date: "2026-06-26", type: "研报", title: "原木：低库存需求尚可，价格反弹", content: "1-5月房企施工、新开工、竣工面积同比降12.3%、22.6%、23.4%。到港回落，需求尚可，库存偏低，原木期货价格小幅反弹。(摘要为系统自动生成，仅供参考，请以正文阐述为准)" },
];

export function Team() {
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  return (
    <div className="flex flex-col md:flex-row h-full max-h-screen">
      {/* Mobile Header */}
      <div className="md:hidden bg-white p-4 flex justify-between items-center border-b border-slate-200 sticky top-0 z-10">
        <h1 className="font-bold text-lg text-slate-800">研究团队</h1>
        <button onClick={() => setShowMobileMenu(!showMobileMenu)} className="p-2">
          <Menu className="w-5 h-5 text-slate-600" />
        </button>
      </div>

      {/* Left Sidebar (Teams & Analysts) */}
      {/* Mobile Overlay */}
      {showMobileMenu && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-[50] md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setShowMobileMenu(false)}
        />
      )}
      <aside className={cn(
        "bg-white border-r border-slate-200 flex-shrink-0 flex transition-transform duration-300 z-[60] md:z-40",
        "fixed md:static inset-y-0 left-0 h-full",
        showMobileMenu ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        {/* Teams Col */}
        <div className="w-28 md:w-32 bg-slate-50 border-r border-slate-200 overflow-y-auto custom-scrollbar">
          {TEAMS.map((team, idx) => (
            <div 
              key={team} 
              className={cn(
                "px-3 py-4 text-sm cursor-pointer text-center md:text-left transition-colors",
                idx === 2 ? "bg-brand text-white font-medium" : "text-slate-600 hover:bg-slate-100"
              )}
            >
              {team}
            </div>
          ))}
        </div>
        
        {/* Analysts Col */}
        <div className="w-48 md:w-56 overflow-y-auto custom-scrollbar bg-white">
          <div className="p-3 border-b border-slate-100">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="请输入分析师姓名" 
                className="w-full bg-slate-50 border border-slate-200 rounded-full py-1.5 pl-9 pr-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand"
              />
            </div>
          </div>
          <div className="flex flex-col">
            {ANALYSTS.map(analyst => (
              <div 
                key={analyst.id} 
                className={cn(
                  "flex items-center gap-3 p-3 cursor-pointer transition-colors border-l-4",
                  analyst.active 
                    ? "bg-brand-50 border-brand" 
                    : "border-transparent hover:bg-slate-50"
                )}
                onClick={() => setShowMobileMenu(false)}
              >
                <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden flex-shrink-0">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${analyst.name}`} alt={analyst.name} />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-slate-800">{analyst.name}</span>
                  <span className="text-xs text-brand font-medium flex items-center gap-1">
                    <span className="text-brand">👑</span> {analyst.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Profile Area */}
      <main className="flex-1 overflow-y-auto custom-scrollbar bg-white relative">
        {/* Profile Header */}
        <div className="p-4 md:p-8 bg-gradient-to-br from-slate-50 to-white border-b border-slate-100">
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-slate-200 border-4 border-white shadow-sm overflow-hidden flex-shrink-0">
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=李亚飞`} alt="李亚飞" className="w-full h-full object-cover" />
            </div>
            
            <div className="flex-1 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl font-bold text-slate-800">李亚飞</h2>
                <div className="flex items-center gap-2">
                  <span className="text-xs bg-brand-50 text-brand px-2 py-1 rounded font-medium">👑 首席分析师</span>
                  <span className="text-xs bg-slate-800 text-white px-2 py-1 rounded font-medium">👑 黑色金属行政负责人</span>
                </div>
                <span className="text-xs text-slate-400 ml-auto">投资咨询资格证号：Z0021184</span>
              </div>
              
              <div className="text-sm text-slate-600">
                <span className="font-medium text-slate-700">研究品种：</span> 螺纹钢、热轧卷板、原木、废钢
              </div>
              
              <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 md:line-clamp-none">
                国泰君安期货黑色板块行政负责人、首席分析师，天津大学工程硕士，2023年上海期货交易所优秀黑色金属分析师第一名。主要从事黑色产业链上下游基本面研究工作，擅长将宏微观相结合，自上而下分析黑色商品运行逻辑，并提出投研策略。观点多次被新浪财经、期货日报、证券时报等多家知名媒体转载，策略和观点获得市场普遍认可。
              </p>
              
              <div className="flex items-center gap-3 pt-2">
                <button className="bg-brand text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-brand-600 transition-colors">
                  取消关注
                </button>
                <button className="border border-slate-200 text-slate-600 px-4 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1 hover:bg-slate-50 transition-colors">
                  <Share className="w-4 h-4" /> 分享
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto custom-scrollbar border-b border-slate-200 px-4 md:px-8 sticky top-0 bg-white/90 backdrop-blur-md z-10">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "whitespace-nowrap py-4 px-4 text-sm font-medium transition-colors relative",
                activeTab === tab ? "text-brand" : "text-slate-500 hover:text-slate-800"
              )}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand rounded-t-full" />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-4 md:p-8">
          <div className="bg-slate-50/50 rounded-2xl p-4 md:p-6 border border-slate-100">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-4">
              <div className="w-1 h-4 bg-brand rounded-full" />
              选择品种查看逻辑线
            </h3>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {LOGIC_TAGS.map((tag, idx) => (
                <button key={tag} className={cn(
                  "px-4 py-1.5 rounded-full text-sm font-medium transition-colors",
                  idx === 0 ? "bg-white text-brand shadow-sm border border-brand/20" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                )}>
                  {tag}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4 mb-6 text-sm">
              <select className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 outline-none focus:border-brand">
                <option>热门范围：全部</option>
              </select>
              <select className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 outline-none focus:border-brand">
                <option>事件类型：全部事件</option>
              </select>
            </div>

            {/* Timeline */}
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-[5.5rem] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-brand-200 before:to-slate-100">
              {MOCK_VIEWS.map((view) => (
                <div key={view.id} className="relative flex items-start justify-between md:justify-normal md:odd:flex-row-reverse group">
                  {/* Timeline Dot */}
                  <div className="flex items-center justify-center w-6 h-6 rounded-full border-4 border-white bg-brand absolute left-[5.5rem] -translate-x-1/2 md:left-1/2 shadow-sm z-10 group-hover:scale-110 transition-transform" />
                  
                  {/* Date (Left side on desktop) */}
                  <div className="w-[5.5rem] shrink-0 md:w-[calc(50%-2rem)] md:text-right md:pr-8 text-sm font-bold text-slate-700 pt-1">
                    {view.date}
                    <div className="text-xs text-slate-400 font-normal mt-1">{view.type}</div>
                  </div>
                  
                  {/* Content Card (Right side on desktop) */}
                  <div className="w-[calc(100%-6.5rem)] md:w-[calc(50%-2rem)] md:pl-8">
                    <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group-hover:border-brand-200">
                      <h4 className="font-bold text-slate-800 text-sm leading-snug mb-2 group-hover:text-brand transition-colors">
                        {view.title}
                      </h4>
                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 mb-3">
                        {view.content}
                      </p>
                      <button className="text-brand text-xs font-medium flex items-center gap-1 ml-auto hover:text-brand-600">
                        查看详情 <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
