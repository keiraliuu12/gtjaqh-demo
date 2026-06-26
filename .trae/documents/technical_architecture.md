## 1. 架构设计
```mermaid
graph TD
    subgraph "前端层 (Frontend)"
        A["React 18"]
        B["Tailwind CSS"]
        C["React Router"]
        D["Recharts / ECharts"]
        A --> B
        A --> C
        A --> D
    end
    
    subgraph "状态管理 (State Management)"
        E["React Context / Hooks"]
    end
    
    subgraph "数据层 (Mock Data)"
        F["Mock 研报数据"]
        G["Mock 分析师数据"]
        H["Mock 图表数据"]
    end
    
    A --> E
    E --> F
    E --> G
    E --> H
```

## 2. 技术栈说明
- **前端框架**：React 18
- **构建工具**：Vite
- **路由管理**：React Router DOM
- **样式方案**：Tailwind CSS (配合 Lucide React 提供图标)
- **图表库**：Recharts (或 ECharts-for-React，用于可视化广场的图表展示)
- **UI组件**：基于 Tailwind 自定义封装组件，保证与设计稿一致
- **自适应方案**：利用 Tailwind 的响应式前缀 (`md:`, `lg:`) 处理PC与移动端的布局差异。

## 3. 路由定义
| 路由路径 | 页面说明 |
|-------|---------|
| `/` | 重定向到 `/home` |
| `/home` | 首页 (暂空) |
| `/reports` | 研报页面 (包含筛选侧边栏和列表) |
| `/team` | 研究团队页面 (分析师列表及个人主页) |
| `/dashboard` | 可视化广场 (看板树状目录及图表) |
| `/profile` | 我的页面 (暂空) |

## 4. 目录结构规划
```text
src/
├── components/       # 公共组件 (布局、导航栏、图表组件等)
├── pages/            # 页面组件
│   ├── Home/         # 首页
│   ├── Reports/      # 研报
│   ├── Team/         # 研究团队
│   ├── Dashboard/    # 可视化广场
│   └── Profile/      # 我的
├── data/             # Mock数据 (分离静态数据)
├── assets/           # 静态资源 (图片、样式)
├── App.jsx           # 根组件 (路由配置)
└── main.jsx          # 入口文件
```

## 5. 核心组件设计
- **LayoutComponent**: 包含内容区和底部导航栏（移动端底部，PC端顶部/侧边）的全局布局组件。
- **FilterSidebar**: 研报页面的多维度筛选组件，支持Checkbox和Radio组合。
- **ReportCard**: 研报列表中的单项卡片，展示标签、标题、信息。
- **AnalystProfile**: 研究团队中展示分析师详细信息及Tab切换的组件。
- **ChartWidget**: 可视化广场中统一的图表卡片组件，支持标题、操作按钮及内部图表渲染。
