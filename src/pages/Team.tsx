import { useState } from "react";
import { Search, UserPlus, Share, ChevronRight, Menu, Crown, User, Plus, Check, Star, ArrowLeft, ChevronDown, ChevronUp, Eye, Clock, Activity, Power, ImageIcon, ChevronLeft, X } from "lucide-react";
import { cn } from "../utils";

const TEAMS = ["我的关注", "黑色金属", "农产品", "有色及贵金属", "绿色金融与...", "能源化工", "资产配置", "金融工程"];

const INITIAL_ANALYSTS = [
  // 黑色金属
  { id: 1, name: "李亚飞", title: "首席分析师", type: "crown", team: "黑色金属", tags: ["螺纹钢", "热轧卷板", "原木", "废钢"] },
  { id: 2, name: "刘豫武", title: "高级分析师", type: "crown", team: "黑色金属", tags: ["焦煤", "焦炭"] },
  { id: 3, name: "金园园", title: "联系人", type: "user", team: "黑色金属", tags: ["锰硅", "硅铁"] },
  { id: 4, name: "樊园园", title: "分析师", type: "crown", team: "黑色金属", tags: ["动力煤"] },
  // 农产品
  { id: 5, name: "周小球", title: "首席分析师", type: "crown", team: "农产品" },
  { id: 6, name: "傅博", title: "首席分析师", type: "crown", team: "农产品" },
  { id: 7, name: "吴光静", title: "资深分析师", type: "crown", team: "农产品" },
  { id: 8, name: "李隽钰", title: "首席分析师", type: "crown", team: "农产品" },
  { id: 9, name: "吴昊", title: "首席分析师", type: "crown", team: "农产品" },
  { id: 10, name: "谢义钦", title: "高级分析师", type: "crown", team: "农产品" },
  { id: 11, name: "尹恺宜", title: "高级分析师", type: "crown", team: "农产品" },
  // 有色及贵金属
  { id: 12, name: "王蓉", title: "所长助理", type: "crown", team: "有色及贵金属" },
  { id: 13, name: "季先飞", title: "首席分析师", type: "crown", team: "有色及贵金属" },
  { id: 14, name: "王宗源", title: "联系人", type: "user", team: "有色及贵金属" },
  { id: 15, name: "杨蕤", title: "联系人", type: "user", team: "有色及贵金属" },
  // 绿色金融与...
  { id: 16, name: "唐惠珽", title: "资深分析师", type: "crown", team: "绿色金融与..." },
];

const TABS = ["观点追踪", "研究报告", "实时快评", "策略研究", "数据看板", "直播路演"];

const LOGIC_TAGS = ["螺纹钢", "热轧卷板", "原木", "废钢"];

const MOCK_VIEWS = [
  { id: 1, date: "2026-06-26", type: "研报", title: "硅铁：成本底部支撑，价格宽幅震荡 锰硅：板块情绪共振，关注矿端变动 20260626", content: "【基本面跟踪】【趋势强度】硅铁趋势强度：0；锰硅趋势强度：0【行业新闻】铁合金在线：伊丽莎白（PE）港口发生火灾事故引起市场强烈关注，今日部分锰矿山发布装船延期通知，6-7月该港口部分锰矿数..." },
  { id: 2, date: "2026-06-26", type: "研报", title: "螺纹钢：宽幅震荡 热轧卷板：宽幅震荡", content: "钢联周度：产量降，库存增，表需降；钢协数据：粗钢日产增，库存同比增；钢材出口环比增，同比降。钢联、钢协数据。(摘要为系统自动生成，仅供参考，请以正文阐述为准)" },
  { id: 3, date: "2026-06-26", type: "研报", title: "原木：低库存需求尚可，价格反弹", content: "1-5月房企施工、新开工、竣工面积同比降12.3%、22.6%、23.4%。到港回落，需求尚可，库存偏低，原木期货价格小幅反弹。(摘要为系统自动生成，仅供参考，请以正文阐述为准)" },
];

const STRATEGY_SUB_TABS = ["铁矿石单边", "铁矿石价差", "钢材单边", "钢材价差", "卷螺价差", "钢材铁矿比", "钢材焦煤比", "焦煤铁矿比", "钢厂利润"];

const RESEARCH_SUB_TABS = ["全部研报", "合集", "日报", "周报", "观点精粹", "月报", "行情快评", "半年报", "市场调研", "年报", "热点追踪", "专题研究", "数据报告", "板块分析"];

const MOCK_REPORTS = [
  { id: 1, type: "日报", title: "硅铁：成本底部支撑，价格宽幅震荡 锰硅：板块情绪共振，关注矿端变动 20260626", tag: "黑色成材", authors: "李亚飞,金园园", level: "R3", time: "08:18" },
  { id: 2, type: "日报", title: "螺纹钢：宽幅震荡 热轧卷板：宽幅震荡", tag: "黑色成材", authors: "李亚飞", level: "R3", time: "08:10" },
  { id: 3, type: "日报", title: "原木：低库存需求尚可，价格反弹", tag: "黑色成材", authors: "李亚飞", level: "R3", time: "08:08" },
  { id: 4, type: "日报", title: "铁矿石：供需宽松，价格下跌", tag: "黑色成材", authors: "李亚飞", level: "R3", time: "08:08" },
];

function StrategyResearch() {
  const [activeSubTab, setActiveSubTab] = useState(STRATEGY_SUB_TABS[0]);

  return (
    <div className="flex flex-col h-full w-full bg-slate-50/50">
      {/* Sub Tabs */}
      <div className="flex items-center justify-between border-b border-slate-200 px-4 pc:px-6 bg-white shrink-0">
        <div className="flex overflow-x-auto custom-scrollbar gap-4 pc:gap-6">
          {STRATEGY_SUB_TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveSubTab(tab)}
              className={cn(
                "whitespace-nowrap py-3 text-[13px] pc:text-sm font-medium transition-colors relative",
                activeSubTab === tab ? "text-[#0052D9]" : "text-slate-600 hover:text-slate-900"
              )}
            >
              {tab}
              {activeSubTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0052D9] rounded-t-full" />
              )}
            </button>
          ))}
        </div>
        <div className="hidden pc:block text-xs text-slate-400 shrink-0 ml-4">
          更新频率：周度 发布时间：2026-06-09
        </div>
      </div>
      
      {/* Content */}
      <div className="p-4 pc:p-6 grid grid-cols-1 pc:grid-cols-2 gap-4 pc:gap-6">
        {/* Card 1 */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 pc:p-5 shadow-sm">
          <h3 className="font-bold text-slate-800 text-sm pc:text-base mb-4">铁矿石观点：中性偏空，铁水增量空间有限</h3>
          <div className="text-xs pc:text-sm text-slate-600 space-y-2 leading-relaxed">
            <p>逻辑：中性偏空。钢厂利润承压，需求端短期铁水复产空间有限；</p>
            <p>供给：供给依然维持宽松，本澳巴发运小幅下降，Vale发运冲量；</p>
            <p>需求：上周铁水复产1.38万吨，短期需求仍有支撑，但参考钢厂检修数据，钢厂短期复产空间有限；</p>
            <p>库存：45港口库存小幅去库，钢厂维持低库存；</p>
            <p>上行驱动：供给扰动；下行驱动：产业链需求负反馈；</p>
            <div className="h-2"></div>
            <p>更新时间：每周周日下午</p>
            <p>策略有效期：7月中</p>
            <p>风险提示：铁矿供给再出扰动（上行风险），钢材需求不及预期（下行风险）</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 pc:p-5 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-600 text-sm pc:text-base">I2609_收盘价</h3>
            <Eye className="w-4 h-4 text-slate-400 cursor-pointer hover:text-slate-600" />
          </div>
          <div className="flex items-center gap-2 mb-4 text-xs font-medium text-slate-700">
            <div className="flex items-center gap-1"><div className="w-4 h-0.5 bg-[#0052D9]"></div> I2609_收盘价</div>
          </div>
          <div className="flex-1 min-h-[150px] bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-center text-slate-400 text-xs relative overflow-hidden">
             {/* Fake Line Chart */}
             <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="absolute inset-0 w-full h-full stroke-[#0052D9] fill-transparent stroke-[0.5]">
               <polyline points="0,20 5,18 10,25 15,30 20,28 25,15 30,18 35,35 40,32 45,30 50,10 55,20 60,18 65,30 70,35 75,20 80,15 85,15 90,5 95,10 100,25" />
             </svg>
          </div>
          <div className="mt-3 text-[10px] text-slate-400">数据来源：国泰君安期货研究</div>
        </div>

        {/* Card 3 */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 pc:p-5 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-600 text-sm pc:text-base">247家钢铁企业：液态铁：日均产量：中华人民共和国 (周度)</h3>
            <Eye className="w-4 h-4 text-slate-400 cursor-pointer hover:text-slate-600" />
          </div>
          <div className="flex items-center flex-wrap gap-3 mb-4 text-xs font-medium text-slate-700">
            <div className="flex items-center gap-1"><div className="w-4 h-0.5 bg-[#E3A063]"></div> 2022年</div>
            <div className="flex items-center gap-1"><div className="w-4 h-0.5 bg-[#87CEEB]"></div> 2023年</div>
            <div className="flex items-center gap-1"><div className="w-4 h-0.5 bg-[#4CAF50]"></div> 2024年</div>
            <div className="flex items-center gap-1"><div className="w-4 h-0.5 bg-[#0052D9]"></div> 2025年</div>
            <div className="flex items-center gap-1"><div className="w-4 h-0.5 bg-[#D32F2F]"></div> 2026年</div>
          </div>
          <div className="flex-1 min-h-[150px] bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-center text-slate-400 text-xs relative overflow-hidden">
             {/* Fake Multi Line Chart */}
             <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="absolute inset-0 w-full h-full fill-transparent stroke-[0.5]">
               <polyline points="0,40 20,35 40,30 60,35 80,45 100,40" stroke="#E3A063" />
               <polyline points="0,35 20,25 40,20 60,30 80,25 100,35" stroke="#87CEEB" />
               <polyline points="0,30 20,20 40,15 60,25 80,20 100,30" stroke="#4CAF50" />
               <polyline points="0,25 20,15 40,10 60,20 80,15 100,25" stroke="#0052D9" />
               <polyline points="0,20 20,10 40,5 60,15 80,10 100,20" stroke="#D32F2F" />
             </svg>
          </div>
          <div className="mt-3 text-[10px] text-slate-400">数据来源：钢联、国泰君安期货研究</div>
        </div>

        {/* Card 4 */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 pc:p-5 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-600 text-sm pc:text-base">铁矿石：进口：库存：45个港口 (周度)</h3>
            <Eye className="w-4 h-4 text-slate-400 cursor-pointer hover:text-slate-600" />
          </div>
          <div className="flex items-center flex-wrap gap-3 mb-4 text-xs font-medium text-slate-700">
            <div className="flex items-center gap-1"><div className="w-4 h-0.5 bg-[#E3A063]"></div> 2022年</div>
            <div className="flex items-center gap-1"><div className="w-4 h-0.5 bg-[#87CEEB]"></div> 2023年</div>
            <div className="flex items-center gap-1"><div className="w-4 h-0.5 bg-[#4CAF50]"></div> 2024年</div>
            <div className="flex items-center gap-1"><div className="w-4 h-0.5 bg-[#0052D9]"></div> 2025年</div>
            <div className="flex items-center gap-1"><div className="w-4 h-0.5 bg-[#D32F2F]"></div> 2026年</div>
          </div>
          <div className="flex-1 min-h-[150px] bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-center text-slate-400 text-xs relative overflow-hidden">
             {/* Fake Multi Line Chart */}
             <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="absolute inset-0 w-full h-full fill-transparent stroke-[0.5]">
               <polyline points="0,45 20,40 40,42 60,45 80,42 100,40" stroke="#E3A063" />
               <polyline points="0,35 20,32 40,35 60,40 80,38 100,35" stroke="#87CEEB" />
               <polyline points="0,25 20,20 40,15 60,20 80,18 100,15" stroke="#4CAF50" />
               <polyline points="0,20 20,18 40,22 60,25 80,20 100,10" stroke="#0052D9" />
               <polyline points="0,10 20,5 40,8 60,10 80,5 100,8" stroke="#D32F2F" />
             </svg>
          </div>
          <div className="mt-3 text-[10px] text-slate-400">数据来源：钢联、国泰君安期货研究</div>
        </div>

      </div>
    </div>
  );
}

function ResearchReports() {
  const [activeSubTab, setActiveSubTab] = useState(RESEARCH_SUB_TABS[0]);

  return (
    <div className="flex flex-col h-full w-full bg-white">
      {/* Sub Tabs */}
      <div className="flex items-center px-3 pc:px-4 py-3 shrink-0">
        <div className="flex overflow-x-auto custom-scrollbar gap-2">
          {RESEARCH_SUB_TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveSubTab(tab)}
              className={cn(
                "whitespace-nowrap px-3 py-1 text-[13px] transition-colors border rounded-md shrink-0",
                activeSubTab === tab 
                  ? "border-[#0052D9] text-[#0052D9] bg-[#eff6ff]" 
                  : "border-slate-200 text-slate-600 bg-white hover:bg-slate-50"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      
      {/* Content */}
      <div className="px-3 pc:px-4 pb-4 flex flex-col gap-3">
        {MOCK_REPORTS.map(report => (
          <div key={report.id} className="bg-white border border-slate-200 rounded-lg p-3 pc:p-4 flex gap-3 pc:gap-4 hover:shadow-sm transition-shadow cursor-pointer">
            {/* Left Type Icon */}
            <div className="shrink-0 flex items-center justify-center w-10 h-10 pc:w-12 pc:h-12 rounded border border-[#0052D9]/30 bg-[#eff6ff]">
              <span className="text-[#0052D9] font-medium text-xs pc:text-[13px]">{report.type}</span>
            </div>
            
            {/* Right Content */}
            <div className="flex-1 min-w-0 flex flex-col justify-between">
              <h3 className="text-[13px] pc:text-[15px] font-medium text-slate-800 leading-snug mb-3">
                {report.title}
              </h3>
              
              <div className="flex items-center justify-between mt-auto">
                <span className="text-[10px] pc:text-[11px] text-slate-500 border border-slate-200 rounded px-1.5 py-0.5 bg-slate-50">
                  {report.tag}
                </span>
                
                <div className="flex items-center gap-1.5 pc:gap-2 text-[10px] pc:text-[11px] text-slate-400">
                  <span>{report.authors}</span>
                  <span className="w-px h-2.5 bg-slate-300"></span>
                  <span>{report.level}</span>
                  <span className="w-px h-2.5 bg-slate-300"></span>
                  <span>{report.time}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const MOCK_ROADSHOWS = [
  {
    id: 1,
    status: "进行中",
    statusIcon: "activity",
    statusColor: "bg-red-500",
    time: "2025-08-07 15:30",
    title: "双胶纸豫鲁地区调研走访实录与市场杂谈——“星月胶辉”系列直播第四期",
    author: "石忆宁",
    level: "R3",
    tags: ["化工", "化工", "化工", "能源"],
    buttonText: "会议结束",
    buttonStyle: "bg-[#4b8df8] text-white"
  },
  {
    id: 2,
    status: "已结束",
    statusIcon: "power",
    statusColor: "bg-slate-400",
    time: "2025-08-07 15:30",
    title: "双胶纸豫鲁地区调研走访实录与市场杂谈——“星月胶辉”系列直播第四期",
    author: "石忆宁 石忆宁 石忆宁 石忆宁 石忆...",
    level: "R3",
    tags: ["化工", "化工", "化工", "能源"],
    buttonText: "已签到",
    buttonStyle: "bg-[#4b8df8] text-white"
  },
  {
    id: 3,
    status: "预告",
    statusIcon: "clock",
    statusColor: "bg-[#0052D9]",
    time: "2025-08-07 15:30",
    title: "双胶纸豫鲁地区调研走访实录与市场杂谈——“星月胶辉”系列直播第四期",
    author: "石忆宁",
    level: "R3",
    tags: ["农产品", "化工", "化工", "能源"],
    buttonText: "我要报名",
    buttonStyle: "bg-[#0052D9] text-white"
  },
  {
    id: 4,
    status: "预告",
    statusIcon: "clock",
    statusColor: "bg-[#0052D9]",
    time: "2025-08-07 15:30",
    title: "双胶纸豫鲁地区调研走访实录与市场杂谈——“星月胶辉”系列直播第四期",
    author: "石忆宁",
    level: "R3",
    tags: ["农产品", "化工", "化工", "能源"],
    buttonText: "我已报名",
    buttonStyle: "bg-[#4b8df8] text-white"
  }
];

const MOCK_FLASH_REVIEWS = [
  {
    id: 1,
    author: "李亚飞",
    time: "04-08 11:24",
    tag: "硅铁",
    title: "地缘溢价短期消退，关注利润驱使硅铁供应扩张冲击",
    content: "昨日硅铁盘面存1.68%的跌幅，最低可达5710元/吨，呈现超预期走弱态势，今日受市场情绪影响低开，核心逻辑在于前期提示的“高估值与成本下移”隐患正在产业端加速兑现。微观层面上，随着兰炭价格的实质性走弱，硅铁底部成本支撑出现明显松动；与此同时，前期盘面的丰厚利润正加速向供给端传导，不仅刺激青海、甘肃等区域逐步复产，叠加陕西地区前期检修结束恢复供应，南方等地短期或存丰水期开工预期，硅铁整体供给呈现加速扩张的趋势，或使得短期存供需偏过剩矛盾。在近期地缘情绪溢价短期逐步消退的背景下，市场交易核心或迁移至“成本塌陷与供给增量”的双重弱现实共振。综合来看，当前硅铁盘面正处于加速挤压高利润与高估值泡沫的阶段，除情绪溢价外，向上驱动较弱，关注仓单的交割与注册节奏，切忌盲目入场抄底，后市操作需密切跟踪各产区复产的落地规模、新能源电力对综...",
    needsExpand: true
  },
  {
    id: 2,
    author: "李亚飞",
    time: "04-08 11:23",
    tag: "锰硅",
    title: "宏观退潮挤压情绪泡沫，锰硅或向产业短期回归",
    content: "今日锰硅盘面受美国特朗普宣两周谈判预期的突发影响大幅低开，开盘即达2.47%的显著跌幅，核心逻辑在于前期强力支撑盘面的“地缘溢价”正加速消散，加速了市场交易重心向产业基本面的回归。这一走势印证了此前的预判：在外部宏观多头情绪短期退潮的催化下，锰硅自身供需矛盾开始全面主导盘面。随着北方锰硅工厂集中减产计划的开展，锰矿需求预期实质性走弱已带动港口矿价松动，这使得锰硅的底部成本支撑面临走弱。在“地缘情绪降温”、“成本端松动”与“短期供需过剩”的多重共振下，盘面上行驱动减弱。综合来看，当前锰硅正处于挤压前期情绪泡沫的阶段，等待估值回归，切忌盲目入场抄底，后市操作节奏需紧密跟踪美伊谈判的实质进展、锰矿价格的下探深度以及终端实际需求对盘面企稳的支撑力度。",
    needsExpand: false
  }
];

function FlashReview() {
  const [expandedIds, setExpandedIds] = useState<number[]>([]);

  const toggleExpand = (id: number) => {
    setExpandedIds(prev => 
      prev.includes(id) ? prev.filter(expandedId => expandedId !== id) : [...prev, id]
    );
  };

  return (
    <div className="flex flex-col h-full w-full bg-slate-50/50 p-3 pc:p-4 gap-3 pc:gap-4 overflow-y-auto custom-scrollbar">
      {MOCK_FLASH_REVIEWS.map((review) => {
        const isExpanded = expandedIds.includes(review.id);
        return (
          <div key={review.id} className="bg-white border border-slate-200 rounded-lg p-3 pc:p-4 shadow-sm flex flex-col">
            {/* Header */}
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 pc:w-12 pc:h-12 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden shrink-0 border border-slate-200">
                <User className="w-5 h-5 pc:w-6 pc:h-6 text-slate-400" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-slate-800 text-sm pc:text-base">{review.author}</span>
                  <span className="text-[11px] pc:text-xs text-slate-500">{review.time}</span>
                </div>
                <div className="inline-flex">
                  <span className="text-[10px] pc:text-[11px] text-slate-600 border border-slate-200 rounded px-1.5 py-0.5 bg-white">
                    {review.tag}
                  </span>
                </div>
              </div>
            </div>

            {/* Content */}
            <h4 className="font-bold text-slate-800 text-[13px] pc:text-[15px] mb-2 leading-snug">
              {review.title}
            </h4>
            
            <div className="relative">
              <p className={cn(
                "text-xs pc:text-[13px] text-slate-600 leading-relaxed text-justify",
                !isExpanded && "line-clamp-5"
              )}>
                {review.content}
              </p>
              
              {review.needsExpand && (
                <button 
                  onClick={() => toggleExpand(review.id)}
                  className={cn(
                    "absolute right-0 bg-white pl-8 pr-1 text-[#0052D9] text-xs pc:text-[13px] hover:text-blue-700 font-medium",
                    isExpanded ? "bottom-0" : "bottom-[2px]"
                  )}
                  style={{
                    background: 'linear-gradient(to right, transparent, white 20%, white)'
                  }}
                >
                  {isExpanded ? '收起' : '展开'}
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

const DASHBOARD_SUB_TABS = ["钢材", "铁矿石", "废钢"];

const MOCK_DASHBOARD_CHARTS = [
  { id: 1, title: "全国建材钢厂螺纹钢实际周产量（周）", source: "钢联,国泰君安期货研究", unit: "万吨" },
  { id: 2, title: "螺纹钢：建筑钢材钢铁企业：实际产量：...", source: "我的钢铁网,国泰君安期货研究", unit: "万吨" },
  { id: 3, title: "螺纹钢：建筑钢材钢铁企业：实际产量：...", source: "我的钢铁网,国泰君安期货研究", unit: "万吨" },
  { id: 4, title: "螺纹钢：库存：中华人民共和国（周度）", source: "钢联,国泰君安期货研究", unit: "万吨" },
  { id: 5, title: "全国建材钢厂螺纹钢库存（周）", source: "钢联,国泰君安期货研究", unit: "万吨" },
  { id: 6, title: "中国螺纹钢库存：35城市：合计（周）", source: "钢联,国泰君安期货研究", unit: "万吨" },
];

function DataDashboard() {
  const [activeSubTab, setActiveSubTab] = useState(DASHBOARD_SUB_TABS[0]);
  const [expandedChart, setExpandedChart] = useState<any>(null);

  return (
    <div className="flex flex-col h-full w-full bg-white">
      {/* Sub Tabs */}
      <div className="flex items-center px-4 py-3 border-b border-slate-100 shrink-0">
        <div className="flex gap-4">
          {DASHBOARD_SUB_TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveSubTab(tab)}
              className={cn(
                "px-4 py-1 text-[13px] transition-colors rounded-full border",
                activeSubTab === tab 
                  ? "border-[#0052D9] text-[#0052D9]" 
                  : "border-transparent text-slate-600 hover:bg-slate-50"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      
      {/* Content */}
      <div className="p-3 pc:p-4 grid grid-cols-2 gap-3 pc:gap-4 overflow-y-auto custom-scrollbar flex-1">
        {MOCK_DASHBOARD_CHARTS.map(chart => (
          <div key={chart.id} className="bg-white border border-slate-200 rounded-lg p-2 pc:p-3 shadow-sm flex flex-col relative group">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[11px] pc:text-[13px] font-medium text-slate-800 truncate pr-6">{chart.title}</h3>
              <button onClick={() => setExpandedChart(chart)} className="text-slate-400 hover:text-slate-800 absolute right-2 top-2 transition-colors">
                <Eye className="w-3.5 h-3.5 pc:w-4 pc:h-4" />
              </button>
            </div>
            
            {/* Legend & Pagination */}
            <div className="flex items-center justify-between text-[8px] pc:text-[10px] text-slate-500 mb-2">
              <div className="flex items-center gap-1.5 pc:gap-2 flex-wrap">
                <div className="flex items-center gap-0.5"><div className="w-2.5 h-0.5 bg-[#4b8df8]"></div>2018年</div>
                <div className="flex items-center gap-0.5"><div className="w-2.5 h-0.5 bg-slate-400"></div>2019年</div>
                <div className="flex items-center gap-0.5"><div className="w-2.5 h-0.5 bg-red-400"></div>2020年</div>
                <div className="flex items-center gap-0.5"><div className="w-2.5 h-0.5 bg-yellow-400"></div></div>
              </div>
              <div className="flex items-center gap-0.5 shrink-0 ml-1">
                <ChevronLeft className="w-2.5 h-2.5 text-slate-300 cursor-pointer" />
                <span>1/3</span>
                <ChevronRight className="w-2.5 h-2.5 cursor-pointer hover:text-slate-800" />
              </div>
            </div>

            <div className="text-right text-[8px] pc:text-[10px] text-slate-400 mb-1">{chart.unit}</div>
            
            {/* Chart Area */}
            <div className="flex-1 h-20 pc:h-28 relative border-b border-slate-200 mb-1.5 pc:mb-2 overflow-hidden">
              <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="absolute inset-0 w-full h-full fill-transparent stroke-[0.5]">
                {/* Simulated complex lines matching the screenshot */}
                <polyline points="0,40 10,38 20,35 30,36 40,30 50,32 60,35 70,33 80,45 90,42 100,40" stroke="#4b8df8" />
                <polyline points="0,35 10,30 20,25 30,28 40,20 50,22 60,30 70,28 80,25 90,30 100,35" stroke="#94a3b8" />
                <polyline points="0,30 10,25 20,20 30,18 40,15 50,18 60,25 70,22 80,20 90,25 100,30" stroke="#f87171" />
                <polyline points="0,20 10,15 20,18 30,15 40,10 50,12 60,15 70,18 80,10 90,12 100,20" stroke="#facc15" />
                <polyline points="0,45 10,48 20,45 30,42 40,45 50,48 60,45 70,48 80,50 90,48 100,45" stroke="#22c55e" />
              </svg>
            </div>
            
            {/* X Axis */}
            <div className="flex justify-between text-[8px] pc:text-[9px] text-slate-400 mb-2 px-1">
              <span>01/07</span>
              <span>03/11</span>
              <span>05/13</span>
              <span>07/15</span>
              <span>09/16</span>
              <span>12/31</span>
            </div>
            
            {/* Source */}
            <div className="text-[8px] pc:text-[9px] text-slate-400 mt-auto truncate">
              {chart.source}
            </div>
          </div>
        ))}
      </div>

      {/* Expanded Modal */}
      {expandedChart && (
        <div className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm" onClick={() => setExpandedChart(null)}>
          <div className="bg-white rounded-xl w-full max-w-3xl p-4 pc:p-6 flex flex-col shadow-2xl transform transition-all" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base pc:text-lg font-bold text-slate-800">{expandedChart.title}</h3>
              <button onClick={() => setExpandedChart(null)} className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors">
                <X className="w-5 h-5 pc:w-6 pc:h-6" />
              </button>
            </div>
            
            <div className="flex items-center justify-between text-xs pc:text-sm text-slate-500 mb-4">
              <div className="flex items-center gap-3 pc:gap-4">
                <div className="flex items-center gap-1"><div className="w-4 h-0.5 bg-[#4b8df8]"></div>2018年</div>
                <div className="flex items-center gap-1"><div className="w-4 h-0.5 bg-slate-400"></div>2019年</div>
                <div className="flex items-center gap-1"><div className="w-4 h-0.5 bg-red-400"></div>2020年</div>
                <div className="flex items-center gap-1"><div className="w-4 h-0.5 bg-yellow-400"></div>2021年</div>
                <div className="flex items-center gap-1"><div className="w-4 h-0.5 bg-green-500"></div>2022年</div>
              </div>
            </div>

            <div className="text-right text-xs text-slate-400 mb-2">{expandedChart.unit}</div>
            
            {/* Bigger Chart Area */}
            <div className="flex-1 h-[40vh] min-h-[250px] relative border-b border-slate-200 mb-3">
              <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="absolute inset-0 w-full h-full fill-transparent stroke-[0.5]">
                <polyline points="0,40 10,38 20,35 30,36 40,30 50,32 60,35 70,33 80,45 90,42 100,40" stroke="#4b8df8" />
                <polyline points="0,35 10,30 20,25 30,28 40,20 50,22 60,30 70,28 80,25 90,30 100,35" stroke="#94a3b8" />
                <polyline points="0,30 10,25 20,20 30,18 40,15 50,18 60,25 70,22 80,20 90,25 100,30" stroke="#f87171" />
                <polyline points="0,20 10,15 20,18 30,15 40,10 50,12 60,15 70,18 80,10 90,12 100,20" stroke="#facc15" />
                <polyline points="0,45 10,48 20,45 30,42 40,45 50,48 60,45 70,48 80,50 90,48 100,45" stroke="#22c55e" />
              </svg>
            </div>
            
            <div className="flex justify-between text-xs text-slate-400 mb-4 px-2">
              <span>01/07</span>
              <span>03/11</span>
              <span>05/13</span>
              <span>07/15</span>
              <span>09/16</span>
              <span>12/31</span>
            </div>
            
            <div className="text-xs text-slate-400 border-t border-slate-100 pt-4">
              数据来源：{expandedChart.source}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function LiveRoadshow() {
  return (
    <div className="flex flex-col h-full w-full bg-white p-4 pc:p-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1 h-4 bg-[#0052D9] rounded-full" />
        <h3 className="font-bold text-slate-800 text-[15px]">线下会议</h3>
      </div>

      {/* Carousel */}
      <div className="flex overflow-x-auto custom-scrollbar gap-2 pb-4">
        {MOCK_ROADSHOWS.map((item) => (
          <div key={item.id} className="w-[140px] shrink-0 flex flex-col bg-white border border-slate-200 rounded overflow-hidden shadow-sm">
            {/* Image Placeholder */}
            <div className="relative aspect-[16/9] bg-slate-100 flex items-center justify-center">
              <ImageIcon className="w-5 h-5 text-slate-300" />
              
              {/* Status Badges */}
              <div className="absolute top-1 left-1 flex items-center rounded overflow-hidden text-[8px] text-white font-medium transform origin-top-left scale-90">
                <div className={cn("flex items-center gap-0.5 px-1 py-0.5", item.statusColor)}>
                  {item.statusIcon === 'activity' && <Activity className="w-2.5 h-2.5" />}
                  {item.statusIcon === 'power' && <Power className="w-2.5 h-2.5" />}
                  {item.statusIcon === 'clock' && <Clock className="w-2.5 h-2.5" />}
                  {item.status}
                </div>
                <div className="bg-black/40 px-1 py-0.5 backdrop-blur-sm">
                  {item.time}
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-2 flex flex-col flex-1">
              <h4 className="font-bold text-slate-800 text-[11px] leading-snug line-clamp-2 mb-1.5 min-h-[2rem]">
                {item.title}
              </h4>
              
              <div className="flex items-center gap-1.5 text-[9px] text-slate-500 mb-1.5">
                <span className="truncate">{item.author}</span>
                <span className="shrink-0">{item.level}</span>
              </div>

              <div className="flex flex-wrap gap-0.5 mb-2 mt-auto">
                {item.tags.map((tag, idx) => (
                  <span key={idx} className="text-[8px] text-slate-500 border border-slate-200 rounded-[2px] px-1 py-px bg-slate-50">
                    {tag}
                  </span>
                ))}
              </div>

              <button className={cn("w-full py-1 rounded text-[11px] font-medium transition-colors", item.buttonStyle)}>
                {item.buttonText}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Team() {
  const [activeTeam, setActiveTeam] = useState(TEAMS[1]);
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [followedIds, setFollowedIds] = useState<number[]>([1]); // 默认关注李亚飞
  const [selectedAnalystId, setSelectedAnalystId] = useState<number | null>(null);
  const [isDescExpanded, setIsDescExpanded] = useState(false);

  const analysts = activeTeam === "我的关注" 
    ? INITIAL_ANALYSTS.filter(a => followedIds.includes(a.id))
    : INITIAL_ANALYSTS.filter(a => a.team === activeTeam);

  const toggleFollow = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setFollowedIds(prev => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  const selectedAnalyst = INITIAL_ANALYSTS.find(a => a.id === selectedAnalystId);

  return (
    <div className="flex-1 relative flex flex-col overflow-hidden min-h-0">
      {/* Mobile Search Bar (Only visible in mobile, fixed at top) */}
      <div className="pc:hidden px-3 py-2 bg-white shrink-0 border-b border-slate-100 z-10">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="请输入研究员姓名或品种" 
            className="w-full bg-slate-50 border border-slate-200 rounded-full py-1.5 pl-9 pr-3 text-xs focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand"
          />
        </div>
      </div>

      {/* ---------------- MOBILE VIEW (Directory layout matching Screenshot 1) ---------------- */}
      <div className="pc:hidden flex-1 flex w-full bg-white relative overflow-hidden min-h-0">
        {/* Detail Page Overlay */}
        <div className={cn(
          "absolute inset-0 bg-slate-50 z-20 transition-transform duration-300 flex flex-col overflow-hidden",
          selectedAnalystId !== null ? "translate-x-0" : "translate-x-full"
        )}>
          {selectedAnalyst && (
            <>
              {/* Back Header */}
              <div className="bg-white px-4 h-12 flex items-center gap-3 shrink-0 border-b border-slate-100 sticky top-0 z-30">
                <button onClick={() => setSelectedAnalystId(null)} className="p-1 -ml-1 text-slate-600">
                  <ArrowLeft className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar">
                {/* Profile Header (Mobile Detail) */}
                <div className="p-4 bg-gradient-to-br from-slate-50 to-white border-b border-slate-100 relative">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-14 h-14 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 border border-white shadow-sm overflow-hidden flex-shrink-0">
                        <User className="w-7 h-7" />
                      </div>
                      
                      <div className="flex-1 min-w-0 pr-[4.5rem] pt-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <h2 className="text-lg font-bold text-slate-800">{selectedAnalyst.name}</h2>
                          <span className="text-[10px] bg-orange-50 text-brand px-1.5 py-0.5 rounded font-medium flex items-center gap-0.5">
                            {selectedAnalyst.type === 'crown' ? <Crown className="w-3 h-3" /> : <User className="w-3 h-3" />}
                            {selectedAnalyst.title}
                          </span>
                        </div>
                        
                        <div className="text-[10px] text-slate-400">投资咨询资格证号：Z0021184</div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col">
                      {selectedAnalyst.tags && (
                        <div className="flex flex-wrap gap-1.5 mb-2.5">
                          {selectedAnalyst.tags.map((tag: string, idx: number) => (
                            <span key={idx} className="text-[10px] text-[#2563eb] bg-[#eff6ff] px-1.5 py-0.5 rounded-sm">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                      
                      <div className="relative">
                        <p className={cn(
                          "text-[11px] text-slate-500 leading-relaxed text-justify transition-all duration-300",
                          !isDescExpanded && "line-clamp-3"
                        )}>
                          国泰君安期货黑色板块行政负责人、首席分析师，天津大学工学硕士，2023年上海期货交易所优秀黑色金属分析师第一名。主要从事黑色产业链上下游基本面研究工作，擅长将宏微观相结合，自上而下分析黑色商品运行逻辑，并提出投研策略。观点多次被新浪财经、期货日报、证券时报等多家知名媒体转载，策略和观点获得市场普遍认可。
                        </p>
                        <button 
                          onClick={() => setIsDescExpanded(!isDescExpanded)}
                          className="flex items-center justify-center w-full mt-1 py-1 text-[10px] text-slate-400 hover:text-slate-600 transition-colors"
                        >
                          {isDescExpanded ? (
                            <ChevronUp className="w-3 h-3" />
                          ) : (
                            <ChevronDown className="w-3 h-3" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Floating Action Buttons */}
                  <div className="absolute right-4 top-4 flex items-center gap-2">
                    <button 
                      onClick={(e) => toggleFollow(e, selectedAnalyst.id)}
                      className={cn(
                        "w-8 h-8 flex items-center justify-center rounded-full transition-colors",
                        followedIds.includes(selectedAnalyst.id)
                          ? "bg-orange-50 text-orange-400"
                          : "bg-slate-50 text-slate-400 hover:bg-slate-100"
                      )}
                    >
                      <Star className={cn("w-4 h-4", followedIds.includes(selectedAnalyst.id) ? "fill-current" : "")} />
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-50 text-slate-400 hover:bg-slate-100 transition-colors">
                      <Share className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Mobile Tabs */}
                <div className="flex overflow-x-auto custom-scrollbar border-b border-slate-200 px-4 sticky top-0 bg-white/90 backdrop-blur-md z-10">
                  {TABS.map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={cn(
                        "whitespace-nowrap py-3 px-3 text-[15px] font-medium transition-colors relative",
                        activeTab === tab ? "text-brand" : "text-slate-500"
                      )}
                    >
                      {tab}
                      {activeTab === tab && (
                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand rounded-t-full" />
                      )}
                    </button>
                  ))}
                </div>

                {/* Mobile Tab Content */}
                {activeTab === "策略研究" ? (
                  <StrategyResearch />
                ) : activeTab === "研究报告" ? (
                  <ResearchReports />
                ) : activeTab === "实时快评" ? (
                  <FlashReview />
                ) : activeTab === "直播路演" ? (
                  <LiveRoadshow />
                ) : activeTab === "数据看板" ? (
                  <DataDashboard />
                ) : (
                  <div className="p-4 bg-white">
                    <div className="flex items-center gap-2 mb-4 text-xs">
                      <div className="w-1 h-3 bg-brand rounded-full" />
                      <span className="font-bold text-slate-800">选择品种查看逻辑线</span>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {LOGIC_TAGS.map((tag, idx) => (
                        <button key={tag} className={cn(
                          "px-3 py-1 rounded-sm text-xs transition-colors",
                          idx === 0 ? "bg-white text-[#2563eb] border border-[#2563eb]" : "bg-white text-slate-600 border border-slate-200"
                        )}>
                          {tag}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 mb-6">
                      <select className="bg-slate-50 border-none rounded px-2 py-1 outline-none text-xs text-slate-600">
                        <option>热门范围：全部</option>
                      </select>
                      <select className="bg-slate-50 border-none rounded px-2 py-1 outline-none text-xs text-slate-600">
                        <option>事件类型：全部事件</option>
                      </select>
                    </div>

                    {/* Mobile Timeline */}
                    <div className="space-y-4 relative before:absolute before:inset-0 before:ml-[3.5rem] before:-translate-x-px before:h-full before:w-0.5 before:bg-slate-100">
                      {MOCK_VIEWS.map((view) => (
                        <div key={view.id} className="relative flex items-start group">
                          {/* Timeline Dot */}
                          <div className="flex items-center justify-center w-3 h-3 rounded-full border-2 border-white bg-brand absolute left-[3.5rem] -translate-x-1/2 shadow-sm z-10" />
                          
                          {/* Date */}
                          <div className="w-[3.5rem] shrink-0 text-right pr-4 text-xs font-bold text-slate-700 pt-0.5">
                            {view.date.substring(5)} {/* Show only MM-DD */}
                            <div className="text-[10px] text-slate-400 font-normal mt-0.5">{view.type}</div>
                          </div>
                          
                          {/* Content Card */}
                          <div className="flex-1 pl-4">
                            <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                              <h4 className="font-bold text-slate-800 text-xs leading-snug mb-2">
                                {view.title}
                              </h4>
                              <p className="text-[10px] text-slate-500 leading-relaxed line-clamp-3 mb-2">
                                {view.content}
                              </p>
                              <div className="text-brand text-[10px] flex items-center justify-end gap-0.5">
                                查看详情 <ChevronRight className="w-3 h-3" />
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Left Sidebar */}
        <div className="w-[100px] bg-[#f5f6f8] flex-shrink-0 overflow-y-auto custom-scrollbar">
          {TEAMS.map((team) => (
            <div
              key={team}
              onClick={() => setActiveTeam(team)}
              className={cn(
                "py-4 px-2 text-center text-[13px] relative transition-colors cursor-pointer",
                activeTeam === team
                  ? "bg-white text-brand font-medium"
                  : "text-slate-600 hover:bg-slate-100"
              )}
            >
              {activeTeam === team && (
                <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-brand" />
              )}
              {team}
            </div>
          ))}
        </div>

        {/* Right Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar bg-white p-4">
          <h2 className="text-lg font-bold text-slate-800 mb-4">{activeTeam}</h2>

          <div className="space-y-6">
            {analysts.map((analyst) => {
                const isFollowed = followedIds.includes(analyst.id);
                return (
                <div 
                  key={analyst.id} 
                  className="flex items-center gap-3 cursor-pointer"
                  onClick={() => setSelectedAnalystId(analyst.id)}
                >
                  {/* Avatar */}
                  <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 overflow-hidden shrink-0">
                  <User className="w-6 h-6" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-slate-800 text-base whitespace-nowrap">{analyst.name}</span>
                    <span className={cn(
                      "text-[10px] px-1.5 py-0.5 rounded flex items-center gap-0.5 shrink-0 font-medium",
                      analyst.type === 'crown' ? "bg-orange-50 text-brand" : "bg-blue-50 text-blue-600"
                    )}>
                      {analyst.type === 'crown' ? <Crown className="w-3 h-3" /> : <User className="w-3 h-3" />}
                      {analyst.title}
                    </span>
                  </div>
                  {/* Optional Tags */}
                  {analyst.tags && (
                    <div className="flex flex-wrap gap-1 mt-0.5">
                      {analyst.tags.map((tag: string, idx: number) => (
                        <span key={idx} className="text-[10px] text-[#2563eb] bg-[#eff6ff] px-1.5 py-0.5 rounded-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Follow Button */}
                <button 
                  onClick={(e) => toggleFollow(e, analyst.id)}
                  className={cn(
                  "shrink-0 w-7 h-7 flex items-center justify-center rounded-full transition-colors",
                  isFollowed 
                    ? "text-orange-400 bg-orange-50" 
                    : "text-slate-400 bg-slate-100 hover:bg-slate-200"
                )}>
                  <Star className={cn("w-4 h-4", isFollowed ? "fill-current" : "")} />
                </button>
              </div>
            )})}
            {analysts.length === 0 && (
              <div className="text-center text-slate-400 text-sm mt-10">暂无数据</div>
            )}
          </div>
        </div>
      </div>

      {/* ---------------- PC VIEW (Original 3-pane layout) ---------------- */}
      <div className="hidden pc:flex flex-row flex-1 max-h-full overflow-hidden">
        {/* Left Sidebar (Teams & Analysts) */}
        <aside className="bg-white border-r border-slate-200 flex-shrink-0 flex static inset-y-0 left-0 h-full">
          {/* Teams Col */}
          <div className="w-32 bg-slate-50 border-r border-slate-200 overflow-y-auto custom-scrollbar">
            <div className="px-3 py-4 text-sm font-bold text-brand border-b border-brand-200">
              分析师团队
            </div>
            {TEAMS.map((team) => (
              <div 
                key={team} 
                onClick={() => setActiveTeam(team)}
                className={cn(
                  "px-3 py-4 text-sm cursor-pointer text-left transition-colors relative",
                  activeTeam === team ? "bg-brand text-white font-medium" : "text-slate-600 hover:bg-slate-100"
                )}
              >
                {team}
              </div>
            ))}
          </div>
          
          {/* Analysts Col */}
          <div className="w-56 overflow-y-auto custom-scrollbar bg-white">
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
              {analysts.map(analyst => {
                const isFollowed = followedIds.includes(analyst.id);
                return (
                <div 
                  key={analyst.id} 
                  className={cn(
                    "flex items-center gap-3 p-3 cursor-pointer transition-colors border-l-4",
                    isFollowed 
                      ? "bg-brand-50 border-brand" 
                      : "border-transparent hover:bg-slate-50"
                  )}
                >
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 overflow-hidden flex-shrink-0">
                    <User className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-800">{analyst.name}</span>
                    <span className={cn(
                      "text-xs font-medium flex items-center gap-1 rounded px-1 mt-0.5",
                      analyst.type === 'crown' ? "bg-orange-50 text-brand" : "bg-blue-50 text-blue-600"
                    )}>
                      {analyst.type === 'crown' ? <Crown className="w-3 h-3" /> : <User className="w-3 h-3" />} 
                      {analyst.title}
                    </span>
                  </div>
                </div>
              )})}
            </div>
          </div>
        </aside>

        {/* Main Profile Area */}
        <main className="flex-1 overflow-y-auto custom-scrollbar bg-white relative">
          {/* Profile Header */}
          <div className="p-8 bg-gradient-to-br from-slate-50 to-white border-b border-slate-100">
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 border-4 border-white shadow-sm overflow-hidden flex-shrink-0">
                <User className="w-12 h-12" />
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
                
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-none">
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
          <div className="flex overflow-x-auto custom-scrollbar border-b border-slate-200 px-8 sticky top-0 bg-white/90 backdrop-blur-md z-10">
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "whitespace-nowrap py-4 px-4 text-base font-medium transition-colors relative",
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
          <div className="p-8">
            {activeTab === "策略研究" ? (
              <div className="rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
                <StrategyResearch />
              </div>
            ) : activeTab === "研究报告" ? (
              <div className="rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
                <ResearchReports />
              </div>
            ) : activeTab === "实时快评" ? (
              <div className="rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
                <FlashReview />
              </div>
            ) : activeTab === "直播路演" ? (
              <div className="rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
                <LiveRoadshow />
              </div>
            ) : activeTab === "数据看板" ? (
              <div className="rounded-2xl border border-slate-100 overflow-hidden shadow-sm h-[600px]">
                <DataDashboard />
              </div>
            ) : (
              <div className="bg-slate-50/50 rounded-2xl p-6 border border-slate-100">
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
                <div className="space-y-6 relative before:absolute before:inset-0 before:mx-auto before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-brand-200 before:to-slate-100">
                  {MOCK_VIEWS.map((view) => (
                    <div key={view.id} className="relative flex items-start justify-normal odd:flex-row-reverse group">
                      {/* Timeline Dot */}
                      <div className="flex items-center justify-center w-6 h-6 rounded-full border-4 border-white bg-brand absolute left-1/2 -translate-x-1/2 shadow-sm z-10 group-hover:scale-110 transition-transform" />
                      
                      {/* Date (Left side on desktop) */}
                      <div className="shrink-0 w-[calc(50%-2rem)] text-right pr-8 text-sm font-bold text-slate-700 pt-1">
                        {view.date}
                        <div className="text-xs text-slate-400 font-normal mt-1">{view.type}</div>
                      </div>
                      
                      {/* Content Card (Right side on desktop) */}
                      <div className="w-[calc(50%-2rem)] pl-8">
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
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
