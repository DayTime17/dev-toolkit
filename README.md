# dev-toolkit

> 个人编程小工具集 —— 当前主工具：番茄钟应用（Pomodoro Timer）

一个本地运行的番茄钟桌面 Web 应用，帮助在校学习/编程时进行专注管理。所有数据保存在本地浏览器，不依赖任何后端服务。

## 功能特性

- **三阶段计时循环**：专注（25 分钟）→ 短休息（5 分钟）→ 长休息（15 分钟），每完成 4 个番茄自动进入长休息
- **可视化进度环**：带渐变发光效果的 SVG 圆环，根据状态切换主题色
- **专注记录**：自动记录每次完成的番茄，含开始/结束时间、时长、标签
- **标签系统**：支持自定义标签（工作 / 学习 / 阅读 / 写作 等），按标签归档专注记录
- **组件拖拽**：所有界面元素（计时器、按钮、计数器等）均可自由拖动并持久化位置
- **自定义壁纸**：内置 6 张 Unsplash 壁纸，或粘贴自定义图片 URL
- **自定义颜色**：为专注 / 短休 / 长休 三种状态分别配置主题色
- **声音提示**：状态切换时播放提示音，可开关
- **自动衔接**：可选自动进入下一阶段
- **本地持久化**：所有设置和记录通过 `localStorage` 保存（key: `pomodoro-timer-storage-v2`）

## 技术栈

| 类别 | 选型 |
| --- | --- |
| 框架 | React 18 |
| 语言 | TypeScript 5.8 |
| 构建 | Vite 6 |
| 样式 | Tailwind CSS 3 |
| 状态管理 | Zustand 5（含 `persist` 中间件） |
| 图标 | lucide-react |
| 类名合并 | clsx + tailwind-merge |

## 快速开始

### 环境要求

- Node.js ≥ 18
- npm（或 pnpm / yarn，下文以 npm 为例）

### 安装与运行

```bash
# 1. 克隆仓库
git clone https://github.com/DayTime17/dev-toolkit.git
cd dev-toolkit

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev
```

开发服务器默认运行在 `http://localhost:5173`。

### 常用脚本

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动 Vite 开发服务器（HMR） |
| `npm run build` | 类型检查 + 生产构建，输出到 `dist/` |
| `npm run preview` | 预览生产构建 |
| `npm run lint` | 运行 ESLint 检查 |
| `npm run check` | 仅做 TypeScript 类型检查（不输出文件） |

## 目录结构

```
dev-toolkit/
├── public/                 # 静态资源
├── src/
│   ├── components/         # UI 组件
│   │   ├── DraggablePanel.tsx     # 拖拽容器包装器
│   │   ├── Empty.tsx
│   │   ├── PomodoroCounter.tsx   # 完成番茄计数
│   │   ├── PomodoroRecords.tsx   # 专注记录弹窗
│   │   ├── SettingsModal.tsx      # 设置弹窗
│   │   ├── StatusBadge.tsx       # 当前状态徽标
│   │   ├── TagSelector.tsx        # 标签选择器
│   │   ├── TimerCircle.tsx       # 计时圆环
│   │   ├── TimerControls.tsx     # 控制按钮（开始/重置/跳过）
│   │   └── WallpaperSettings.tsx # 壁纸设置弹窗
│   ├── hooks/
│   │   ├── useTimer.ts          # 计时核心逻辑
│   │   └── useTheme.ts
│   ├── lib/
│   │   └── utils.ts            # cn() 类名合并工具
│   ├── pages/
│   │   └── Home.tsx            # 主页面
│   ├── store/
│   │   └── timerStore.ts       # Zustand 全局状态
│   ├── utils/
│   │   └── audio.ts            # 声音播放
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 数据与隐私

- 所有专注记录、设置、组件位置仅保存在你本机浏览器的 `localStorage` 中
- 不上传任何数据到服务器
- 清除浏览器数据会丢失所有记录，请谨慎操作

## 开发说明

- 计时精度依赖 `setInterval(1000)`，长时间挂起到后台标签页可能因浏览器节流产生偏差
- 壁纸图片来自 Unsplash CDN，需要联网加载
- 自定义壁纸通过图片 URL 引入，不做本地存储

## 路线图

- [ ] 导出 / 导入专注记录（JSON）
- [ ] 按标签 / 日期统计专注时长
- [ ] 桌面通知 API 集成
- [ ] PWA 离线支持

## License

个人自用项目，暂未设定开源协议。
