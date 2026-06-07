# 杨明个人作品集网站 - 技术架构文档

## 1. 架构设计

```mermaid
graph TB
    subgraph 前端层
        A[React + TypeScript]
        B[Tailwind CSS]
        C[Framer Motion]
        D[Lucide Icons]
    end
    
    subgraph 状态层
        E[Zustand Store]
    end
    
    subgraph 构建层
        F[Vite]
    end
    
    A --> B
    A --> C
    A --> D
    A --> E
    E --> A
    F --> A
```

## 2. 技术栈详情

| 类别 | 技术 | 版本 |
|------|------|------|
| 框架 | React | 18.x |
| 语言 | TypeScript | 5.x |
| 构建工具 | Vite | 5.x |
| 样式 | Tailwind CSS | 3.x |
| 状态管理 | Zustand | 4.x |
| 动画 | Framer Motion | 11.x |
| 图标 | Lucide React | latest |
| 路由 | React Router DOM | 6.x |

## 3. 路由定义

| 路由 | 页面组件 | 描述 |
|------|----------|------|
| / | HomePage | 单页应用主页 |
| /projects/:id | ProjectDetail | 项目详情（Modal覆盖）|

## 4. 组件结构

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx        # 顶部导航栏
│   │   └── Footer.tsx       # 页脚
│   ├── sections/
│   │   ├── Hero.tsx          # Hero区域
│   │   ├── About.tsx        # 关于我
│   │   ├── Skills.tsx       # 技能展示
│   │   ├── Projects.tsx     # 项目展示
│   │   ├── Awards.tsx       # 竞赛奖项
│   │   └── Contact.tsx      # 联系方式
│   ├── ui/
│   │   ├── Button.tsx       # 按钮组件
│   │   ├── Card.tsx         # 卡片组件
│   │   ├── Badge.tsx        # 标签组件
│   │   ├── Modal.tsx        # 模态框
│   │   └── Timeline.tsx     # 时间线
│   └── icons/
│       └── SocialIcons.tsx   # 社交图标
├── hooks/
│   ├── useTheme.ts          # 主题切换
│   └── useScrollSpy.ts      # 滚动监听
├── store/
│   └── usePortfolioStore.ts # 作品集状态
├── data/
│   └── portfolio.ts         # 静态数据
├── types/
│   └── index.ts             # 类型定义
└── App.tsx
```

## 5. 数据模型

```typescript
interface Person {
  name: string;
  title: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  education: Education[];
  socials: Social[];
}

interface Project {
  id: string;
  title: string;
  category: 'ai' | 'frontend' | 'backend' | 'desktop';
  description: string;
  details: string;
  techStack: string[];
  highlights: string[];
  link?: string;
}

interface Skill {
  name: string;
  level: number; // 1-100
  category: 'language' | 'frontend' | 'backend' | 'ai' | 'database' | 'devops';
}

interface Award {
  year: number;
  title: string;
  description?: string;
}
```

## 6. 页面区块划分

| 区块 | 组件 | 滚动锚点 |
|------|------|----------|
| Hero | Hero.tsx | #hero |
| 关于我 | About.tsx | #about |
| 技能展示 | Skills.tsx | #skills |
| 项目展示 | Projects.tsx | #projects |
| 竞赛奖项 | Awards.tsx | #awards |
| 联系方式 | Contact.tsx | #contact |

## 7. 响应式断点

| 断点 | 宽度 | 布局 |
|------|------|------|
| Mobile | < 640px | 单列，堆叠布局 |
| Tablet | 640px - 1024px | 双列网格 |
| Desktop | > 1024px | 多列网格，完整布局 |

## 8. 动画策略

| 场景 | 动画方案 |
|------|----------|
| 页面加载 | Stagger children, fadeInUp |
| 滚动入场 | Intersection Observer + fadeInUp |
| 悬停效果 | scale + shadow + border glow |
| 主题切换 | CSS transition 300ms |
| 项目卡片 | 3D tilt effect on hover |

## 9. SEO与性能

- **静态导出**: 使用 `vite build` 输出静态文件
- **Meta标签**: 每页面独立的 title, description
- **图片优化**: WebP格式，懒加载
- **代码分割**: React.lazy 按需加载
