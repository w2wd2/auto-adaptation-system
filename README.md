# 国产OS人工智能框架自动适配系统

<div align="center">

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.2.0-61dafb.svg)
![Vite](https://img.shields.io/badge/Vite-4.5.0-646cff.svg)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.1-38bdf8.svg)

**基于分层架构设计的国产操作系统与AI框架智能适配解决方案**

[在线演示](https://github.com/Arczotis/auto-adaptation-system) | [技术文档](#技术架构) | [快速开始](#快速开始)

</div>

---

## 📋 项目简介

本项目是一个面向国产操作系统（银河麒麟、统信UOS、中科方德等）的人工智能框架自动适配系统的可视化演示应用。系统采用四层架构设计，通过智能化的环境探查、策略生成、一体化构建与自动化验证流程，实现了对主流AI框架（TensorFlow、PyTorch、MindSpore、PaddlePaddle）在国产硬件平台上的无缝适配。

### ✨ 核心特性

- 🎯 **智能环境探查** - 自动检测操作系统、CPU架构、加速硬件及依赖环境
- 🧠 **策略自动生成** - 基于历史知识库匹配最佳适配策略
- 🔧 **一体化构建部署** - 从源码编译到依赖安装的全流程自动化
- ✅ **自动化验证** - 核心算子测试与典型模型推理基准验证
- 📊 **实时日志监控** - 流式日志输出与任务进度可视化
- 🎨 **现代化界面** - 基于 Tailwind CSS 的深色主题设计

---

## 🏗️ 技术架构

### 系统分层设计

```
┌─────────────────────────────────────────────────────────┐
│  用户接口层 (User Interface Layer)                         │
│  • Web可视化界面  • CLI命令行工具                           │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│  核心控制层 (Core Control Layer)                          │
│  • 工作流引擎  • 策略协调器                                 │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│  功能执行层 (Functional Execution Layer)                  │
│  • 环境探查与依赖分析  • 一体化构建与部署  • 自动化验证      │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│  资源抽象层 (Resource Abstraction Layer)                  │
│  • 国产操作系统接口  • 异构硬件驱动                         │
└─────────────────────────────────────────────────────────┘
```

### 技术栈

#### 前端框架
- **React 18.2.0** - 组件化UI开发
- **Vite 4.5.0** - 快速的开发构建工具
- **Tailwind CSS 3.4.1** - 实用优先的CSS框架

#### UI组件库
- **Lucide React** - 轻量级图标库
- **自定义组件** - 状态卡片、分层视图、日志终端等

#### 开发工具
- **ESLint** - 代码质量检查
- **PostCSS** - CSS处理工具链

---

## 🚀 快速开始

### 环境要求

- Node.js >= 16.0.0
- npm >= 8.0.0 或 yarn >= 1.22.0

### 安装步骤

```bash
# 克隆仓库
git clone https://github.com/Arczotis/auto-adaptation-system.git

# 进入项目目录
cd auto-adaptation-system

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

访问 `http://localhost:3000` 查看应用。

### 构建生产版本

```bash
# 构建
npm run build

# 预览构建结果
npm run preview
```

---

## 📖 使用说明

### 功能模块

#### 1. 系统概览面板
- **已适配国产OS**: 银河麒麟 / 统信UOS / 中科方德
- **支持AI框架**: TensorFlow / PyTorch / MindSpore / Paddle
- **硬件架构兼容**: x86 / ARM / LoongArch / Ascend / DCU
- **适配成功率**: 实时统计最近30天的任务成功率

#### 2. 架构可视化
分层展示系统架构，实时显示各模块的运行状态：
- 🟢 **成功状态** - 模块已就绪
- 🔵 **活跃状态** - 模块正在执行
- ⚪ **空闲状态** - 模块待命

#### 3. 适配任务控制台

**启动适配任务**：
1. 从下拉菜单选择目标配置（如 PyTorch 1.11 + Kylin V10 ARM）
2. 点击"开始适配任务"按钮
3. 实时查看流式日志输出
4. 等待任务完成并查看生成的报告

**日志类型说明**：
- `[INFO]` - 常规信息
- `[WARN]` - 警告信息（黄色高亮）
- `[SUCCESS]` - 成功信息（绿色加粗）

#### 4. 输出报告

任务完成后自动生成两份报告：
- **适配诊断与方案报告** - 环境依赖分析、缺失库列表及补丁路径
- **兼容性与性能验证报告** - 算子通过率、推理耗时对比、资源占用图表

---

## 📁 项目结构

```
auto-adaptation-system/
├── public/              # 静态资源
├── src/
│   ├── App.jsx         # 主应用组件
│   ├── main.jsx        # 应用入口
│   └── index.css       # 全局样式
├── .gitignore
├── package.json
├── vite.config.js      # Vite 配置
├── tailwind.config.js  # Tailwind CSS 配置
├── postcss.config.js   # PostCSS 配置
└── README.md
```

### 核心组件说明

| 组件 | 说明 |
|------|------|
| `AutoAdaptationSystem` | 主应用组件，管理全局状态和任务流程 |
| `StatusCard` | 统计卡片组件，展示系统关键指标 |
| `LayerBox` | 分层架构可视化组件 |
| `ModuleBadge` | 模块状态徽章组件 |

---

## 🎯 适配流程

### 完整适配流程（自动化）

```
1️⃣ 环境探查与依赖分析（约2秒）
   ├── 检测操作系统类型与版本
   ├── 识别CPU架构与加速硬件
   ├── 分析Python环境与依赖冲突
   └── 生成《适配诊断与方案报告》

2️⃣ 策略生成（约1.5秒）
   ├── 工作流引擎接收诊断报告
   ├── 从历史知识库匹配最佳策略
   ├── 规划依赖安装路径
   └── 下发任务至功能执行层

3️⃣ 一体化构建与部署（约4秒）
   ├── 创建隔离虚拟环境
   ├── 安装基础驱动栈
   ├── 从源码编译AI框架
   ├── 应用国产CPU优化参数
   └── 链接动态库

4️⃣ 自动化验证（约3秒）
   ├── 基础导入测试
   ├── 核心算子测试（MatMul、Conv2d、BatchNorm）
   ├── 典型模型推理基准（ResNet50）
   └── 生成《兼容性与性能验证报告》
```

---

## 🧪 支持的配置矩阵

| 操作系统 | CPU架构 | AI框架 | 加速硬件 | 状态 |
|---------|---------|--------|----------|------|
| 银河麒麟 V10 | ARM64 (Kunpeng) | PyTorch 1.11 | Huawei Ascend 910 | ✅ |
| 统信UOS | LoongArch | MindSpore 1.8 | DCU | ✅ |
| 中科方德 | x86_64 | PaddlePaddle 2.3 | NVIDIA GPU | ✅ |
| 银河麒麟 V10 | ARM64 | TensorFlow 2.9 | Ascend 310 | ✅ |

---

## 🔧 开发指南

### 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器（支持热更新）
npm run dev

# 代码检查
npm run lint
```

### 自定义配置

#### 修改适配流程

编辑 `src/App.jsx` 中的 `LOG_STEPS` 和 `MOCK_LOGS` 常量：

```javascript
const LOG_STEPS = [
    { step: 'env_probe', label: '环境探查与依赖智能分析', duration: 2000 },
    { step: 'strategy', label: '核心控制层策略生成', duration: 1500 },
    // 添加更多步骤...
];
```

#### 调整主题样式

修改 `tailwind.config.js` 中的颜色配置：

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        // 自定义颜色
      }
    }
  }
}
```

---

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

### 提交规范

- `feat:` 新功能
- `fix:` 修复Bug
- `docs:` 文档更新
- `style:` 代码格式调整
- `refactor:` 代码重构
- `test:` 测试相关
- `chore:` 构建/工具链相关

---

## 📝 更新日志

### v1.0.0 (2024-12-05)

#### ✨ 新增功能
- 完整的四层架构可视化展示
- 流式日志输出与自动滚动
- 实时任务进度追踪
- 自适应响应式设计

#### 🐛 Bug修复
- 修复不兼容的动画类导致的崩溃问题
- 添加日志文本空值安全检查
- 优化日志渲染性能

#### 🔨 优化改进
- 自定义CSS动画替代第三方插件
- 可选链操作符确保代码健壮性
- 改善用户交互体验

---

## 📄 许可证

本项目采用 [MIT License](LICENSE) 开源协议。

---

## 👥 作者

**Arczotis**

- GitHub: [@Arczotis](https://github.com/Arczotis)

---

## 🙏 致谢

- 感谢国产操作系统社区的支持
- 感谢所有开源项目的贡献者
- 基于技术报告 2.1 节系统架构设计实现

---

## 📮 联系方式

如有问题或建议，欢迎通过以下方式联系：

- 提交 [GitHub Issue](https://github.com/Arczotis/auto-adaptation-system/issues)
- 发送邮件至项目维护者

---

<div align="center">

**⭐ 如果这个项目对你有帮助，请给我们一个 Star！**

Made with ❤️ by Arczotis

</div>
