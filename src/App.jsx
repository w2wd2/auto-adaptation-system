import React, { useState, useEffect } from 'react';
import {
    Activity,
    Server,
    Cpu,
    Layers,
    CheckCircle,
    AlertCircle,
    Play,
    FileText,
    Terminal,
    Settings,
    Database,
    Monitor,
    Box,
    Code
} from 'lucide-react';

// -------------------
// Mock Data & Constants
// -------------------

const MOCK_STATS = [
    { label: '已适配国产OS', value: '3', sub: '银河麒麟 / 统信UOS / 中科方德' },
    { label: '支持AI框架', value: '4', sub: 'TensorFlow / PyTorch / MindSpore / Paddle' },
    { label: '硬件架构兼容', value: '5', sub: 'x86 / ARM / LoongArch / Ascend / DCU' },
    { label: '适配任务成功率', value: '98.5%', sub: '最近30天' },
];

const LOG_STEPS = [
    { step: 'env_probe', label: '环境探查与依赖智能分析', duration: 2000 },
    { step: 'strategy', label: '核心控制层策略生成', duration: 1500 },
    { step: 'deploy', label: '一体化构建与部署', duration: 4000 },
    { step: 'verify', label: '自动化验证', duration: 3000 },
];

const MOCK_LOGS = {
    env_probe: [
        "[INFO] 初始化环境感知模块...",
        "[INFO] 检测到操作系统: 银河麒麟高级服务器操作系统 V10 (SP2)",
        "[INFO] 内核版本: Linux 4.19.90-24.4.v2101.ky10.aarch64",
        "[INFO] 检测到CPU架构: Kunpeng 920 (ARM64)",
        "[INFO] 发现加速硬件: Huawei Ascend 910 NPU",
        "[WARN] 检测到Python环境冲突: 系统预装 3.7.9, 目标框架需求 >= 3.8",
        "[INFO] 生成《适配诊断与方案报告》... 完成"
    ],
    strategy: [
        "[INFO] 工作流引擎接收诊断报告...",
        "[INFO] 策略协调器分析历史知识库...",
        "[INFO] 匹配最佳适配策略: Strategy_ARM64_Ascend_PyTorch_v1.11",
        "[INFO] 规划依赖路径: glibc 2.28 -> OpenBLAS -> Ascend Driver 21.0.4",
        "[INFO] 下发任务至功能执行层..."
    ],
    deploy: [
        "[INFO] 启动一体化构建与部署引擎...",
        "[INFO] 正在隔离虚拟环境 (venv-adapter)...",
        "[INFO] 安装基础驱动栈: Ascend-cann-toolkit_5.1.RC2",
        "[INFO] 正在从源码编译 PyTorch (Torch_NPU)...",
        "[INFO] 应用国产CPU优化参数: -O3 -mcpu=tsv110",
        "[INFO] 链接动态库: libascendcl.so -> /usr/local/Ascend/lib64",
        "[SUCCESS] 框架构建完成，耗时 34s"
    ],
    verify: [
        "[INFO] 启动自动化验证模块...",
        "[INFO] 执行基础导入测试: import torch; import torch_npu [PASS]",
        "[INFO] 执行核心算子测试: MatMul, Conv2d, BatchNorm [PASS]",
        "[INFO] 执行典型模型推理基准: ResNet50 (Batch=32) [PASS]",
        "[INFO] 生成《兼容性与性能验证报告》... 完成",
        "[SUCCESS] 全流程适配任务结束，系统就绪。"
    ]
};

// -------------------
// Components
// -------------------

const StatusCard = ({ icon: Icon, label, value, sub }) => (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 flex flex-col justify-between hover:border-blue-500 transition-colors">
        <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">{label}</span>
            <Icon className="w-5 h-5 text-blue-400" />
        </div>
        <div>
            <div className="text-2xl font-bold text-white mb-1">{value}</div>
            <div className="text-xs text-slate-500">{sub}</div>
        </div>
    </div>
);

const LayerBox = ({ title, children, color = "border-slate-600" }) => (
    <div className={`border-l-4 ${color} bg-slate-800/50 p-4 rounded-r-lg mb-4 relative`}>
        <div className="absolute -left-[23px] top-4 w-4 h-4 rounded-full bg-slate-800 border-2 border-slate-600 flex items-center justify-center">
            <div className={`w-2 h-2 rounded-full ${color.replace('border', 'bg')}`}></div>
        </div>
        <h3 className="text-sm font-semibold text-slate-300 mb-2 uppercase tracking-wider">{title}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {children}
        </div>
    </div>
);

const ModuleBadge = ({ icon: Icon, name, status = "idle" }) => {
    let statusColor = "bg-slate-700 text-slate-300";
    if (status === "active") statusColor = "bg-blue-600 text-white animate-pulse";
    if (status === "success") statusColor = "bg-green-600 text-white";

    return (
        <div className={`${statusColor} p-2 rounded flex items-center gap-2 text-sm transition-all duration-300`}>
            <Icon className="w-4 h-4" />
            <span>{name}</span>
        </div>
    );
};

export default function AutoAdaptationSystem() {
    const [isRunning, setIsRunning] = useState(false);
    const [currentStepIndex, setCurrentStepIndex] = useState(-1);
    const [logs, setLogs] = useState([]);
    const [progress, setProgress] = useState(0);
    const logEndRef = React.useRef(null);

    const startTask = () => {
        if (isRunning) return;
        setIsRunning(true);
        setCurrentStepIndex(0);
        setLogs([]);
        setProgress(0);
    };

    // Auto-scroll logs to bottom
    useEffect(() => {
        if (logEndRef.current) {
            logEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [logs]);

    useEffect(() => {
        if (!isRunning || currentStepIndex >= LOG_STEPS.length) {
            if (currentStepIndex >= LOG_STEPS.length) setIsRunning(false);
            return;
        }

        const step = LOG_STEPS[currentStepIndex];
        const stepLogs = MOCK_LOGS[step.step];

        if (!stepLogs || stepLogs.length === 0) {
            setCurrentStepIndex(prev => prev + 1);
            return;
        }

        let logIndex = 0;

        // Simulate logs streaming
        const logInterval = setInterval(() => {
            if (logIndex < stepLogs.length) {
                const logText = stepLogs[logIndex];
                if (logText) {
                    setLogs(prev => [...prev, { text: logText, type: 'info', time: new Date().toLocaleTimeString() }]);
                }
                logIndex++;
            }
        }, step.duration / stepLogs.length);

        // Simulate step transition
        const timeout = setTimeout(() => {
            clearInterval(logInterval);
            setCurrentStepIndex(prev => prev + 1);
            setProgress(((currentStepIndex + 1) / LOG_STEPS.length) * 100);
        }, step.duration);

        return () => {
            clearInterval(logInterval);
            clearTimeout(timeout);
        };
    }, [isRunning, currentStepIndex]);

    // Helper to determine module active state for visualization
    const getModuleStatus = (stepKey) => {
        if (currentStepIndex === -1) return "idle";
        const currentStepKey = LOG_STEPS[currentStepIndex]?.step;
        if (currentStepKey === stepKey) return "active";
        // If passed this step
        const stepIdx = LOG_STEPS.findIndex(s => s.step === stepKey);
        return currentStepIndex > stepIdx ? "success" : "idle";
    };

    return (
        <div className="min-h-screen bg-slate-900 text-slate-200 font-sans selection:bg-blue-500/30">
            {/* Header */}
            <header className="bg-slate-800 border-b border-slate-700 px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-lg">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-blue-500/20 shadow-lg">
                        <Layers className="text-white w-6 h-6" />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-white tracking-wide">国产OS人工智能框架自动适配系统</h1>
                        <p className="text-xs text-slate-400">基于技术报告 2.1 节系统架构设计</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-slate-700/50 rounded-full text-xs text-slate-300">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        系统在线
                    </div>
                    <button className="p-2 hover:bg-slate-700 rounded-full text-slate-400 transition-colors">
                        <Settings className="w-5 h-5" />
                    </button>
                    <div className="w-8 h-8 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full border-2 border-slate-700"></div>
                </div>
            </header>

            <main className="p-6 max-w-7xl mx-auto grid grid-cols-12 gap-6">

                {/* Top Stats Row */}
                <div className="col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatusCard icon={Monitor} label="已适配国产OS" value={MOCK_STATS[0].value} sub={MOCK_STATS[0].sub} />
                    <StatusCard icon={Code} label="支持AI框架" value={MOCK_STATS[1].value} sub={MOCK_STATS[1].sub} />
                    <StatusCard icon={Cpu} label="硬件架构兼容" value={MOCK_STATS[2].value} sub={MOCK_STATS[2].sub} />
                    <StatusCard icon={Activity} label="适配任务成功率" value={MOCK_STATS[3].value} sub={MOCK_STATS[3].sub} />
                </div>

                {/* Left Column: Architecture Visualization */}
                <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
                    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-xl">
                        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <Layers className="w-5 h-5 text-blue-400" />
                            系统架构视图
                        </h2>

                        <div className="relative pl-6 border-l border-slate-700/50 space-y-2">

                            {/* Layer 1: User Interface */}
                            <LayerBox title="1. 用户接口层" color="border-blue-500">
                                <ModuleBadge icon={Monitor} name="Web可视化界面" status="success" />
                                <ModuleBadge icon={Terminal} name="CLI命令行工具" status="idle" />
                            </LayerBox>

                            {/* Layer 2: Core Control */}
                            <LayerBox title="2. 核心控制层" color="border-purple-500">
                                <ModuleBadge icon={Activity} name="工作流引擎" status={getModuleStatus('strategy')} />
                                <ModuleBadge icon={Settings} name="策略协调器" status={getModuleStatus('strategy')} />
                            </LayerBox>

                            {/* Layer 3: Functional Execution */}
                            <LayerBox title="3. 功能执行层 (核心)" color="border-amber-500">
                                <ModuleBadge icon={CheckCircle} name="环境探查与依赖分析" status={getModuleStatus('env_probe')} />
                                <ModuleBadge icon={Box} name="一体化构建与部署引擎" status={getModuleStatus('deploy')} />
                                <ModuleBadge icon={FileText} name="自动化验证模块" status={getModuleStatus('verify')} />
                            </LayerBox>

                            {/* Layer 4: Resource Abstraction */}
                            <LayerBox title="4. 资源抽象层" color="border-green-500">
                                <ModuleBadge icon={Server} name="国产操作系统接口 (Kylin/UOS)" status="success" />
                                <ModuleBadge icon={Cpu} name="异构硬件驱动 (Ascend/LoongArch)" status="success" />
                            </LayerBox>

                        </div>
                    </div>
                </div>

                {/* Right Column: Interactive Console & Task Management */}
                <div className="col-span-12 lg:col-span-7 flex flex-col gap-6">

                    {/* Action Panel */}
                    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-xl">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                <Terminal className="w-5 h-5 text-green-400" />
                                适配任务控制台
                            </h2>
                            <div className="flex gap-3">
                                <select className="bg-slate-900 border border-slate-700 text-sm rounded px-3 py-2 text-slate-300 focus:outline-none focus:border-blue-500">
                                    <option>PyTorch 1.11 + Kylin V10 (ARM)</option>
                                    <option>MindSpore 1.8 + UOS (LoongArch)</option>
                                    <option>PaddlePaddle + Fangde (x86)</option>
                                </select>
                                <button
                                    onClick={startTask}
                                    disabled={isRunning}
                                    className={`flex items-center gap-2 px-4 py-2 rounded font-medium transition-all ${
                                        isRunning
                                            ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                                            : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20'
                                    }`}
                                >
                                    {isRunning ? <Activity className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                                    {isRunning ? '适配进行中...' : '开始适配任务'}
                                </button>
                            </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="mb-6">
                            <div className="flex justify-between text-xs text-slate-400 mb-2">
                                <span>任务进度</span>
                                <span>{Math.round(progress)}%</span>
                            </div>
                            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-blue-500 to-green-400 transition-all duration-500 ease-out"
                                    style={{ width: `${progress}%` }}
                                ></div>
                            </div>
                        </div>

                        {/* Log Terminal */}
                        <div className="bg-slate-950 rounded-lg p-4 font-mono text-xs h-[320px] overflow-y-auto border border-slate-800 shadow-inner custom-scrollbar">
                            {logs.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-slate-600">
                                    <Database className="w-8 h-8 mb-2 opacity-50" />
                                    <p>暂无日志数据。请点击“开始适配任务”以启动流程。</p>
                                    <p className="mt-2 text-[10px] opacity-60">Wait for user trigger...</p>
                                </div>
                            ) : (
                                logs.map((log, index) => (
                                    <div key={index} className="mb-1.5 flex gap-3 opacity-0 animate-fadeIn">
                                        <span className="text-slate-500 shrink-0">[{log.time}]</span>
                                        <span className={`${
                                            log.text?.includes('[WARN]') ? 'text-yellow-400' :
                                                log.text?.includes('[SUCCESS]') ? 'text-green-400 font-bold' :
                                                    'text-slate-300'
                                        }`}>
                      {log.text || ''}
                    </span>
                                    </div>
                                ))
                            )}
                            {/* Anchor for auto-scroll */}
                            <div ref={logEndRef}></div>
                        </div>
                    </div>

                    {/* Reports Section (Output) */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className={`p-4 rounded-lg border border-dashed transition-all ${currentStepIndex > 0 ? 'bg-slate-800/50 border-blue-500/50 text-blue-100' : 'bg-slate-800/20 border-slate-700 text-slate-600'}`}>
                            <div className="flex items-center gap-3 mb-2">
                                <FileText className="w-5 h-5" />
                                <span className="font-semibold text-sm">适配诊断与方案报告</span>
                            </div>
                            <p className="text-xs opacity-70">
                                {currentStepIndex > 0 ? "已生成。包含环境依赖分析、缺失库列表及建议补丁路径。" : "等待环境探查完成..."}
                            </p>
                        </div>

                        <div className={`p-4 rounded-lg border border-dashed transition-all ${currentStepIndex >= 3 ? 'bg-slate-800/50 border-green-500/50 text-green-100' : 'bg-slate-800/20 border-slate-700 text-slate-600'}`}>
                            <div className="flex items-center gap-3 mb-2">
                                <CheckCircle className="w-5 h-5" />
                                <span className="font-semibold text-sm">兼容性与性能验证报告</span>
                            </div>
                            <p className="text-xs opacity-70">
                                {currentStepIndex >= 3 ? "已生成。包含算子通过率、模型推理耗时对比及资源占用图表。" : "等待验证模块完成..."}
                            </p>
                        </div>
                    </div>

                </div>
            </main>

            {/* Footer */}
            <footer className="border-t border-slate-800 mt-6 py-6 text-center text-xs text-slate-500">
                <p>© 2023 国产操作系统适配中心 | 系统版本 v2.1.0 (基于 AB 报告实现)</p>
            </footer>

            <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #0f172a;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #334155;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #475569;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateX(-8px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
        </div>
    );
}