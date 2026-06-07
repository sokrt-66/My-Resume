import type { Person, Project, Skill, Award } from '../types';

export const person: Person = {
  name: '杨明',
  title: '软件工程师 · 全栈开发 · AI应用',
  bio: '具备扎实算法基础与全栈开发能力的软件工程学生，热衷于将AI技术转化为可落地的工程方案',
  email: '2303681736@qq.com',
  phone: '16638206587',
  location: '新乡市红旗区',
  education: [
    {
      period: '2023.09 - 2027.06',
      school: '郑州科技学院',
      major: '软件工程'
    }
  ],
  socials: [
    { name: 'GitHub', url: 'https://github.com', icon: 'github' },
    { name: 'Email', url: 'mailto:2303681736@qq.com', icon: 'mail' }
  ]
};

export const projects: Project[] = [
  {
    id: '1',
    title: '智能知识库问答系统',
    category: 'ai',
    description: '基于 RAG 架构的企业级智能问答系统，支持文档自动解析、向量化存储、语义检索与智能回答生成',
    details: `独立开发基于 RAG 架构的企业级智能问答系统，支持文档自动解析、向量化存储、语义检索与智能回答生成，日均处理查询 500+ 次。

核心工作：
• 文档处理管道：基于 Python 实现 PDF/Word/Markdown 多格式文档解析，使用 BAAI/bge-m3 进行 Embedding 向量化，构建 Qdrant 向量索引库
• 检索增强生成：设计"召回-精排-生成"三级检索链路：向量库 Top-20 召回 → bge-reranker-v2-m3 重排序 → 精选 Top-3 上下文输入 Kimi API 生成回答，问答命中率提升 35%
• Agent 能力扩展：集成工具调用模块，支持联网搜索、数据库查询、代码执行等外部工具动态调用
• 工程化部署：使用 FastAPI 构建异步推理服务，流式输出降低用户等待感知；Docker 容器化部署，Nginx 反向代理`,
    techStack: ['Python', 'FastAPI', 'LangChain', 'Qdrant', 'Kimi API', 'Vue3', 'Docker', 'Nginx'],
    highlights: ['RAG架构', '向量检索', 'AI Agent', '流式输出']
  },
  {
    id: '2',
    title: '全栈开发网站 (wrwen.cn)',
    category: 'frontend',
    description: '独立负责纹样库展示平台从需求分析、技术选型到上线运维的全流程开发，实现多终端适配与稳定运行',
    details: `独立负责 wrwen.cn 个人网站从需求分析、技术选型到上线运维的全流程开发，网站定位为纹样库展示平台。

技术层面：
• 前端采用 HTML5+CSS3+JavaScript 搭建页面，结合 Bootstrap 框架完成响应式设计
• 后端选用 PHP（Laravel 框架）开发数据交互逻辑，搭配 Supabase 云数据库
• 通过 Nginx 配置完成域名解析与 HTTP 服务部署

核心功能模块：
• 文章发布系统：支持 Markdown 编辑、分类标签管理及搜索功能
• 作品展示模块：集成图片懒加载，优化页面加载速度
• 交互功能：平滑滚动、导航吸顶及留言板异步提交

性能优化：静态资源压缩 + CDN 加速，页面加载时间减少 40%，稳定在 1.5 秒内，上线后无宕机。`,
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'PHP', 'Laravel', 'Supabase', 'Nginx'],
    highlights: ['全栈开发', '响应式设计', 'CDN加速', '运维部署']
  },
  {
    id: '3',
    title: '淘宝评论数据分析平台',
    category: 'ai',
    description: '基于 Spark 分布式计算框架的淘宝评论数据分析平台，实现百万级评论数据的智能分析与可视化',
    details: `负责全栈开发，基于 Spark 搭建分布式数据分析引擎，结合 AI 辅助编程工具优化算法逻辑。

核心工作：
• 设计 CSV 评论数据导入解析管道，利用 Pandas 完成数据清洗、特征工程与预处理
• 优化 Spark 分布式计算逻辑，实现用户商品偏好分析、情感倾向判断（基于词典+规则）、关键词提取等智能分析模块，分析效率提升 30%
• 封装 ECharts 可视化组件，以柱状图、词云、折线图直观展示分析结果

独立完成前后端联调与数据库设计，平台可高效处理百万级评论数据。`,
    techStack: ['Vue3', 'ECharts', 'Node.js', 'Express', 'Spark', 'Supabase', 'Pandas'],
    highlights: ['大数据处理', '情感分析', '数据可视化', '分布式计算']
  },
  {
    id: '4',
    title: '基于QT+OpenCV的即时人脸识别系统',
    category: 'desktop',
    description: '利用 Qt 框架和 OpenCV 实现实时人脸识别，并通过 ONNX 导出优化模型，实现跨平台高效部署',
    details: `利用 Qt 框架和 OpenCV 实现实时人脸识别，并通过 ONNX 导出优化模型，实现跨平台高效部署。

核心工作：
• 基于 OpenCV DNN 模块加载预训练人脸检测模型，实现摄像头实时视频流采集与人脸检测标记
• 模型导出优化：将 PyTorch 训练的人脸识别模型导出为 ONNX 格式，配置动态输入维度
• 推理加速：在 NVIDIA GPU 环境下使用 ONNX Runtime + TensorRT 执行提供器，推理速度从 38FPS 提升至 115FPS
• CPU 环境切换至 OpenVINO 后端，实现跨平台兼容
• 使用 Qt 多线程解耦视频采集、模型推理与 UI 渲染，确保界面流畅不卡顿`,
    techStack: ['Qt6', 'OpenCV', 'C++11', 'ONNX Runtime', 'TensorRT', 'OpenVINO', '多线程'],
    highlights: ['计算机视觉', '模型部署优化', '跨平台兼容', '实时识别']
  },
  {
    id: '5',
    title: '微信在线点单小程序',
    category: 'frontend',
    description: '专为云食堂打造的微信点单小程序，支持顾客扫码点餐和前台管理后台',
    details: `基于 Taro + React + TypeScript 开发的微信小程序，使用 Tailwind CSS 进行样式管理。

核心功能：
• 顾客端：扫码点单、商品浏览、购物车管理、订单提交、订单状态查看
• 管理端：订单管理、商品管理、销售统计、权限管理
• 安全保护：注册验证码功能，防止客人错误注册管理员账号

技术栈：Taro + React + TypeScript + Tailwind CSS + Zustand + Supabase + Material Design Icons`,
    techStack: ['Taro', 'React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Supabase'],
    highlights: ['微信小程序', '前后端分离', '权限控制', '响应式设计']
  },
  {
    id: '6',
    title: '音视频播放软件',
    category: 'desktop',
    description: '集成 Qt6 的 QMediaPlayer 与 FFmpeg 库实现的本地音视频播放软件，支持多种格式和1080P流畅播放',
    details: `集成 Qt6 的 QMediaPlayer 与 FFmpeg 库，实现本地音视频文件（MP4/MP3/AVI 等）的解码播放。

核心开发：
• 通过 QOpenGLWidget 优化视频渲染性能，解决高清视频卡顿问题，支持 1080P 视频流畅播放
• 开发自定义控制模块：进度条拖拽、倍速播放（0.5x-2x）、音量调节及字幕加载（.srt/.ass 格式）
• 新增播放列表功能，支持文件批量导入与顺序/随机播放切换

技术优化：
• 通过 Qt 的 QTimer 实现播放状态实时监测，事件过滤器处理键盘快捷键
• 使用 QSettings 保存用户播放记录与偏好设置
• 最终完成单文件打包，减小安装包体积至 15MB 以内`,
    techStack: ['Qt6', 'FFmpeg', 'QOpenGLWidget', 'C++', 'QMediaPlayer'],
    highlights: ['多媒体开发', '1080P播放', '字幕加载', '跨平台打包']
  },
  {
    id: '7',
    title: '基于QT框架的微信聊天应用',
    category: 'desktop',
    description: '基于 QT 框架开发的完整即时通讯应用，支持多线程通信和消息加密传输',
    details: `基于 QT 框架开发的完整即时通讯应用，包含前端图形界面与后端逻辑。

项目特点：
• 采用客户端-服务器架构，支持多线程通信，确保高效的数据传输和流畅的用户体验
• 前端采用 Qt UI 的图形化界面进行设计，实现了消息列表、用户管理、聊天窗口等功能
• 后端通过 MySQL 数据库进行数据存储，包含用户信息、消息记录等
• 实现消息加密传输机制，确保通讯过程中的数据不被泄露
• 涉及异步处理和多线程技术，保证了高并发情况下的稳定性与响应速度`,
    techStack: ['Qt', 'MySQL', 'C++', '多线程', '加密传输'],
    highlights: ['即时通讯', '多线程', '数据库设计', '安全保障']
  },
  {
    id: '8',
    title: '文档编辑工具',
    category: 'desktop',
    description: '基于 Qt6 开发的文档编辑工具，支持多格式文件和明暗主题切换',
    details: `采用 Qt6 的 QTextEdit 与 QFile 类构建核心编辑模块，实现文本输入、格式化、撤销/重做等基础功能。

功能实现：
• 通过 QXmlStreamReader/Writer 与 Markdown 解析库，支持 docx、.md、.txt 等多格式文件的读写与转换
• 利用 Qt 信号与槽机制设计实时自动保存功能，结合 QThread 实现后台文件备份
• 开发自定义右键菜单与快捷键配置模块，提升操作便捷性，用户反馈编辑效率提升 30%
• 使用 Qt Designer 搭建简洁 UI，通过 QSS 样式表实现主题切换（明/暗色模式）
• 完成工具打包与 Windows/macOS 跨平台部署`,
    techStack: ['Qt6', 'QTextEdit', 'Markdown', 'QThread', 'QSS'],
    highlights: ['多格式支持', '自动保存', '跨平台部署', '主题切换']
  },
  {
    id: '9',
    title: '服装数据分析可视化系统',
    category: 'ai',
    description: '全流程独立开发的亿级数据量分析工具，从需求拆解到打包发布全生命周期负责',
    details: `全流程独立开发的亿级数据量分析工具，从需求拆解到打包发布全生命周期负责。

核心工作：
• 封装高性能数据清洗管道（缺失值填充、异常值检测、数据标准化），支持 10 万级数据批量处理
• 自定义多维度分析算法：库存周转率、品类销量贡献率、客单价趋势分析
• 采用 MVC 架构设计 Tkinter GUI，实现图表联动、数据下钻、结果一键导出（Excel/PNG）
• 基于 unittest 编写覆盖核心功能 99% 的测试用例
• 编写批处理脚本实现"双击启动"零配置部署`,
    techStack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Tkinter', 'unittest'],
    highlights: ['数据清洗', 'MVC架构', '可视化分析', '单元测试']
  },
  {
    id: '10',
    title: '超市存销管理系统',
    category: 'backend',
    description: '独立开发超市商品管理、入库、销售、库存预警、数据统计一体化全栈系统',
    details: `独立开发超市商品管理、入库、销售、库存预警、数据统计一体化全栈系统。

技术栈：Vue3 + Element Plus + Node.js(Express) + Supabase(PostgreSQL)

核心功能：
• 解决库存实时同步难题，通过事务保证入库/销售数据原子性，避免超卖、库存负数
• 实现商品分类、条码管理、库存预警、自动补货提醒，降低缺货与积压风险
• 开发销售报表、日/月/年统计、利润分析，用 ECharts 可视化展示经营数据
• 基于 Supabase 做权限控制，区分管理员/收银员角色，防止越权操作

完成前后端全链路开发与部署，支持高并发收银场景，数据响应速度提升 30%。`,
    techStack: ['Vue3', 'Element Plus', 'Node.js', 'Express', 'Supabase', 'PostgreSQL', 'ECharts'],
    highlights: ['全栈系统', '库存管理', '权限控制', '数据可视化']
  }
];

export const skills: Skill[] = [
  // 编程语言
  { name: 'C++', level: 95, category: 'language' },
  { name: 'Python', level: 90, category: 'language' },
  { name: 'JavaScript/TypeScript', level: 85, category: 'language' },
  { name: 'Java', level: 75, category: 'language' },
  { name: 'C', level: 70, category: 'language' },
  
  // 前端
  { name: 'React', level: 85, category: 'frontend' },
  { name: 'Vue', level: 85, category: 'frontend' },
  { name: 'Taro', level: 80, category: 'frontend' },
  { name: 'Tailwind CSS', level: 85, category: 'frontend' },
  { name: 'Bootstrap', level: 80, category: 'frontend' },
  
  // 后端
  { name: 'Node.js', level: 85, category: 'backend' },
  { name: 'Express/Koa', level: 80, category: 'backend' },
  { name: 'FastAPI', level: 80, category: 'backend' },
  { name: 'PHP/Laravel', level: 75, category: 'backend' },
  { name: 'Supabase', level: 85, category: 'backend' },
  
  // AI/ML
  { name: 'LangChain', level: 85, category: 'ai' },
  { name: 'RAG系统', level: 90, category: 'ai' },
  { name: 'ONNX/TensorRT', level: 80, category: 'ai' },
  { name: 'OpenCV', level: 85, category: 'ai' },
  
  // 数据库
  { name: 'MySQL', level: 90, category: 'database' },
  { name: 'PostgreSQL', level: 85, category: 'database' },
  { name: 'SQLite', level: 85, category: 'database' },
  { name: 'Redis', level: 75, category: 'database' },
  { name: 'Qdrant', level: 80, category: 'database' },
  
  // 运维
  { name: 'Linux', level: 85, category: 'devops' },
  { name: 'Nginx', level: 80, category: 'devops' },
  { name: 'Docker', level: 80, category: 'devops' },
  { name: 'Qt6/Qt5', level: 90, category: 'devops' }
];

export const awards: Award[] = [
  { year: 2024, title: 'ICPC团队赛铜奖', description: '国际大学生程序设计竞赛' },
  { year: 2024, title: '河南省"金盾信安杯"挑战赛二等奖', description: '网络安全竞赛' },
  { year: 2023, title: '跨零杯大学生组二等奖', description: '' },
  { year: 2023, title: '蓝桥杯省级一等奖', description: '程序设计竞赛' }
];
