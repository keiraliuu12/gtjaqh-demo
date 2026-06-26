export function Home() {
  return (
    <div className="p-6 md:p-8 flex flex-col items-center justify-center min-h-[80vh]">
      <div className="w-20 h-20 bg-brand-100 rounded-full flex items-center justify-center mb-6">
        <div className="w-10 h-10 bg-brand-500 rounded-full opacity-80" />
      </div>
      <h1 className="text-2xl font-bold text-slate-800 mb-2">欢迎来到国泰君安期货</h1>
      <p className="text-slate-500 text-center max-w-md">
        首页内容建设中... 您可以先体验“研报”、“研究团队”和“可视化广场”模块。
      </p>
    </div>
  );
}
