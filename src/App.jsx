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
    Code,
    User,
    Key,
    Building2,
    ChevronLeft,
    Save,
    Bell,
    Eye,
    Trash2,
    Mail,
    HelpCircle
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

const MODULE_HELP = {
    "Web可视化界面": "提供图形化任务控制台与架构视图展示，支持进度与日志查看。",
    "CLI命令行工具": "用于批量、自动化触发适配任务的命令行接口，便于脚本集成。",
    "工作流引擎": "编排适配流程步骤与依赖关系，调度各功能模块执行。",
    "策略协调器": "依据诊断报告与知识库生成最优适配策略与依赖路径。",
    "环境探查与依赖分析": "检测系统/硬件/语言环境并分析依赖冲突与缺失项。",
    "一体化构建与部署引擎": "执行源码编译、驱动安装、参数优化与部署过程。",
    "自动化验证模块": "进行算子、模型与性能基准测试并输出验证报告。",
    "国产操作系统接口 (Kylin/UOS)": "抽象对各国产 OS 的兼容适配接口层。",
    "异构硬件驱动 (Ascend/LoongArch)": "封装不同硬件架构的驱动与加速库集成。"
};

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

const ModuleBadge = ({ icon: Icon, name, status = "idle", onHelp }) => {
    let statusColor = "bg-slate-700 text-slate-300";
    if (status === "active") statusColor = "bg-blue-600 text-white animate-pulse";
    if (status === "success") statusColor = "bg-green-600 text-white";

    return (
        <div className={`${statusColor} p-2 rounded flex items-center gap-2 text-sm transition-all duration-300`}>
            <Icon className="w-4 h-4" />
            <span>{name}</span>
            <button onClick={() => onHelp && onHelp(name)} className="ml-auto px-1.5 py-0.5 rounded bg-slate-900/40 text-slate-200 hover:bg-slate-900/60">
                <HelpCircle className="w-3.5 h-3.5" />
            </button>
        </div>
    );
};

export default function AutoAdaptationSystem() {
    const [isRunning, setIsRunning] = useState(false);
    const [currentStepIndex, setCurrentStepIndex] = useState(-1);
    const [logs, setLogs] = useState([]);
    const [progress, setProgress] = useState(0);
    const logEndRef = React.useRef(null);
    const [activeView, setActiveView] = useState('dashboard');
    const [accountTab, setAccountTab] = useState('profile');
    const [user, setUser] = useState({ name: '管理员', email: 'admin@example.com', role: '系统管理员' });
    const [passwordState, setPasswordState] = useState({ current: '', next: '', confirm: '' });
    const [org, setOrg] = useState({ name: '某某科技有限公司', legalPerson: '张三', phone: '13800000000', address: '北京市海淀区中关村', taxId: '9111XXXXXXXXXXXX', licenseNo: 'LIC-2023-0001' });
    const [msg, setMsg] = useState({ type: '', text: '' });
    const [messages, setMessages] = useState([]);
    const [selectedMsgIds, setSelectedMsgIds] = useState([]);
    const [detailMsg, setDetailMsg] = useState(null);
    const [helpInfo, setHelpInfo] = useState({ open: false, title: '', desc: '' });
    const [resultModal, setResultModal] = useState({ open: false, status: '' });
    const diagRef = React.useRef(null);
    const verifyRef = React.useRef(null);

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
            const nextIndex = currentStepIndex + 1;
            const isLast = nextIndex >= LOG_STEPS.length;
            if (isLast) {
                const fail = Math.random() < 0.2;
                if (fail) {
                    setLogs(prev => [...prev, { text: "[ERROR] 适配流程在验证阶段失败，请检查依赖配置与驱动版本。", type: 'error', time: new Date().toLocaleTimeString() }]);
                    setResultModal({ open: true, status: 'fail' });
                } else {
                    setResultModal({ open: true, status: 'success' });
                }
                setIsRunning(false);
                setProgress(100);
                setCurrentStepIndex(nextIndex);
            } else {
                setCurrentStepIndex(nextIndex);
                setProgress((nextIndex / LOG_STEPS.length) * 100);
            }
        }, step.duration);

        return () => {
            clearInterval(logInterval);
            clearTimeout(timeout);
        };
    }, [isRunning, currentStepIndex]);

    useEffect(() => {
        try {
            const u = localStorage.getItem('account_user');
            const o = localStorage.getItem('account_org');
            const m = localStorage.getItem('account_messages');
            if (u) setUser(JSON.parse(u));
            if (o) setOrg(JSON.parse(o));
            if (m) {
                setMessages(JSON.parse(m));
            } else {
                const now = new Date().toLocaleString();
                const init = [
                    { id: 'm1', type: '企业认证', title: '企业认证提交成功', content: '您的企业认证材料已提交，正在审核中。', read: false, time: now },
                    { id: 'm2', type: '审核通过', title: '企业认证审核通过', content: '恭喜，您的企业认证审核已通过。', read: false, time: now },
                    { id: 'm3', type: '审核不通过', title: '企业认证审核不通过', content: '很抱歉，认证审核未通过，请补充材料后重新提交。', read: false, time: now },
                    { id: 'm4', type: '修改密码', title: '密码修改提醒', content: '您的账户密码已修改，如非本人操作请及时处理。', read: true, time: now },
                    { id: 'm5', type: '绑定邮箱', title: '邮箱绑定成功', content: '您的邮箱已绑定成功，可用于找回密码与通知。', read: true, time: now }
                ];
                setMessages(init);
                try { localStorage.setItem('account_messages', JSON.stringify(init)); } catch {}
            }
        } catch {}
    }, []);

    const saveUser = () => {
        setMsg({ type: 'success', text: '账户信息已保存' });
        try { localStorage.setItem('account_user', JSON.stringify(user)); } catch {}
        setTimeout(() => setMsg({ type: '', text: '' }), 2000);
    };

    const validatePassword = (v) => /(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}/.test(v);
    const savePassword = () => {
        if (!passwordState.current) { setMsg({ type: 'warn', text: '请输入当前密码' }); return; }
        if (!validatePassword(passwordState.next)) { setMsg({ type: 'warn', text: '新密码需至少8位且包含大小写与数字' }); return; }
        if (passwordState.next !== passwordState.confirm) { setMsg({ type: 'warn', text: '两次输入的新密码不一致' }); return; }
        setMsg({ type: 'success', text: '密码已更新' });
        setPasswordState({ current: '', next: '', confirm: '' });
        setTimeout(() => setMsg({ type: '', text: '' }), 2000);
    };

    const saveOrg = () => {
        setMsg({ type: 'success', text: '企业资料已保存' });
        try { localStorage.setItem('account_org', JSON.stringify(org)); } catch {}
        setTimeout(() => setMsg({ type: '', text: '' }), 2000);
    };

    const saveMessages = (next) => {
        setMessages(next);
        try { localStorage.setItem('account_messages', JSON.stringify(next)); } catch {}
    };

    const openMessages = () => {
        setActiveView('account');
        setAccountTab('messages');
        const unread = messages.find(m => !m.read);
        if (unread) setDetailMsg(unread);
    };

    const toggleSelectAll = () => {
        if (selectedMsgIds.length === messages.length) {
            setSelectedMsgIds([]);
        } else {
            setSelectedMsgIds(messages.map(m => m.id));
        }
    };

    const toggleSelectOne = (id) => {
        setSelectedMsgIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    };

    const deleteSelected = () => {
        if (selectedMsgIds.length === 0) return;
        const next = messages.filter(m => !selectedMsgIds.includes(m.id));
        saveMessages(next);
        setSelectedMsgIds([]);
        setMsg({ type: 'success', text: '已删除选中消息' });
        setTimeout(() => setMsg({ type: '', text: '' }), 2000);
    };

    const deleteOne = (id) => {
        const next = messages.filter(m => m.id !== id);
        saveMessages(next);
        setSelectedMsgIds(prev => prev.filter(x => x !== id));
        setMsg({ type: 'success', text: '消息已删除' });
        setTimeout(() => setMsg({ type: '', text: '' }), 2000);
    };

    const viewDetail = (m) => {
        const next = messages.map(x => x.id === m.id ? { ...x, read: true } : x);
        saveMessages(next);
        setDetailMsg(m);
    };

    const showHelp = (name) => {
        const desc = MODULE_HELP[name] || "暂无说明";
        setHelpInfo({ open: true, title: name, desc });
    };

    const closeHelp = () => setHelpInfo({ open: false, title: '', desc: '' });

    const viewReport = () => {
        setResultModal({ open: false, status: '' });
        if (resultModal.status === 'success') {
            if (verifyRef.current) verifyRef.current.scrollIntoView({ behavior: 'smooth' });
        } else {
            if (diagRef.current) diagRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const retryTask = () => {
        setResultModal({ open: false, status: '' });
        setIsRunning(false);
        setCurrentStepIndex(-1);
        setLogs([]);
        setProgress(0);
        startTask();
    };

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
                    <button onClick={() => setActiveView('account')} className="p-2 hover:bg-slate-700 rounded-full text-slate-400 transition-colors">
                        <Settings className="w-5 h-5" />
                    </button>
                    <button onClick={openMessages} className="w-8 h-8 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full border-2 border-slate-700 hover:shadow-lg hover:shadow-blue-500/30 transition-shadow cursor-pointer"></button>
                    <button onClick={openMessages} className="text-xs px-2 py-1 rounded bg-blue-600/20 text-blue-200 hover:bg-blue-600/30">立即查看新消息</button>
                </div>
            </header>

            {activeView === 'dashboard' ? (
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
                                <ModuleBadge icon={Monitor} name="Web可视化界面" status="success" onHelp={showHelp} />
                                <ModuleBadge icon={Terminal} name="CLI命令行工具" status="idle" onHelp={showHelp} />
                            </LayerBox>

                            {/* Layer 2: Core Control */}
                            <LayerBox title="2. 核心控制层" color="border-purple-500">
                                <ModuleBadge icon={Activity} name="工作流引擎" status={getModuleStatus('strategy')} onHelp={showHelp} />
                                <ModuleBadge icon={Settings} name="策略协调器" status={getModuleStatus('strategy')} onHelp={showHelp} />
                            </LayerBox>

                            {/* Layer 3: Functional Execution */}
                            <LayerBox title="3. 功能执行层 (核心)" color="border-amber-500">
                                <ModuleBadge icon={CheckCircle} name="环境探查与依赖分析" status={getModuleStatus('env_probe')} onHelp={showHelp} />
                                <ModuleBadge icon={Box} name="一体化构建与部署引擎" status={getModuleStatus('deploy')} onHelp={showHelp} />
                                <ModuleBadge icon={FileText} name="自动化验证模块" status={getModuleStatus('verify')} onHelp={showHelp} />
                            </LayerBox>

                            {/* Layer 4: Resource Abstraction */}
                            <LayerBox title="4. 资源抽象层" color="border-green-500">
                                <ModuleBadge icon={Server} name="国产操作系统接口 (Kylin/UOS)" status="success" onHelp={showHelp} />
                                <ModuleBadge icon={Cpu} name="异构硬件驱动 (Ascend/LoongArch)" status="success" onHelp={showHelp} />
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
                            <div className="h-3 bg-slate-700 rounded-full overflow-hidden relative">
                                <div className="h-full bg-gradient-to-r from-blue-500 to-green-400 transition-all duration-500 ease-out" style={{ width: `${progress}%` }}></div>
                                <span className="absolute inset-0 flex items-center justify-center text-[10px] text-white/90">{Math.round(progress)}%</span>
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
                        <div ref={diagRef} className={`p-4 rounded-lg border border-dashed transition-all ${currentStepIndex > 0 ? 'bg-slate-800/50 border-blue-500/50 text-blue-100' : 'bg-slate-800/20 border-slate-700 text-slate-600'}`}>
                            <div className="flex items-center gap-3 mb-2">
                                <FileText className="w-5 h-5" />
                                <span className="font-semibold text-sm">适配诊断与方案报告</span>
                            </div>
                            <p className="text-xs opacity-70">
                                {currentStepIndex > 0 ? "已生成。包含环境依赖分析、缺失库列表及建议补丁路径。" : "等待环境探查完成..."}
                            </p>
                        </div>

                        <div ref={verifyRef} className={`p-4 rounded-lg border border-dashed transition-all ${currentStepIndex >= 3 ? 'bg-slate-800/50 border-green-500/50 text-green-100' : 'bg-slate-800/20 border-slate-700 text-slate-600'}`}>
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
            ) : (
            <main className="p-6 max-w-5xl mx-auto">
                <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-xl">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-white flex items-center gap-2">
                            <User className="w-5 h-5 text-blue-400" />
                            账户中心
                        </h2>
                        <button onClick={() => setActiveView('dashboard')} className="flex items-center gap-2 px-3 py-2 rounded bg-slate-700 hover:bg-slate-600 text-slate-200 text-sm">
                            <ChevronLeft className="w-4 h-4" />返回控制台
                        </button>
                    </div>

                    <div className="flex gap-2 mb-4">
                        <button onClick={() => setAccountTab('profile')} className={`${accountTab==='profile'?'bg-blue-600 text-white':'bg-slate-700 text-slate-300'} px-3 py-2 rounded text-sm`}>账户中心</button>
                        <button onClick={() => setAccountTab('password')} className={`${accountTab==='password'?'bg-blue-600 text-white':'bg-slate-700 text-slate-300'} px-3 py-2 rounded text-sm`}>修改密码</button>
                        <button onClick={() => setAccountTab('org')} className={`${accountTab==='org'?'bg-blue-600 text-white':'bg-slate-700 text-slate-300'} px-3 py-2 rounded text-sm`}>企业资料</button>
                        <button onClick={() => { setAccountTab('messages'); setDetailMsg(null); }} className={`${accountTab==='messages'?'bg-blue-600 text-white':'bg-slate-700 text-slate-300'} px-3 py-2 rounded text-sm`}>我的消息</button>
                    </div>

                    {msg.text && (
                        <div className={`mb-4 px-3 py-2 rounded text-sm ${msg.type==='success'?'bg-green-700/40 text-green-200':msg.type==='warn'?'bg-yellow-700/40 text-yellow-200':'bg-slate-700 text-slate-200'}`}>{msg.text}</div>
                    )}

                    {accountTab === 'profile' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-2">
                                <label className="text-xs text-slate-400">姓名</label>
                                <input value={user.name} onChange={(e)=>setUser(u=>({...u,name:e.target.value}))} className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500" />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-xs text-slate-400">邮箱</label>
                                <input value={user.email} onChange={(e)=>setUser(u=>({...u,email:e.target.value}))} className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500" />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-xs text-slate-400">角色</label>
                                <input value={user.role} readOnly className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-slate-400" />
                            </div>
                            <div className="flex items-end">
                                <button onClick={saveUser} className="flex items-center gap-2 px-4 py-2 rounded bg-blue-600 hover:bg-blue-500 text-white text-sm">
                                    <Save className="w-4 h-4" />保存
                                </button>
                            </div>
                        </div>
                    )}

                    {accountTab === 'password' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-2 md:col-span-2">
                                <label className="text-xs text-slate-400">当前密码</label>
                                <input type="password" value={passwordState.current} onChange={(e)=>setPasswordState(s=>({...s,current:e.target.value}))} className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500" />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-xs text-slate-400">新密码</label>
                                <input type="password" value={passwordState.next} onChange={(e)=>setPasswordState(s=>({...s,next:e.target.value}))} className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500" />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-xs text-slate-400">确认新密码</label>
                                <input type="password" value={passwordState.confirm} onChange={(e)=>setPasswordState(s=>({...s,confirm:e.target.value}))} className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500" />
                            </div>
                            <div className="md:col-span-2">
                                <button onClick={savePassword} className="flex items-center gap-2 px-4 py-2 rounded bg-blue-600 hover:bg-blue-500 text-white text-sm">
                                    <Key className="w-4 h-4" />更新密码
                                </button>
                            </div>
                        </div>
                    )}

                    {accountTab === 'org' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-2">
                                <label className="text-xs text-slate-400">企业名称</label>
                                <input value={org.name} onChange={(e)=>setOrg(o=>({...o,name:e.target.value}))} className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500" />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-xs text-slate-400">法人代表</label>
                                <input value={org.legalPerson} onChange={(e)=>setOrg(o=>({...o,legalPerson:e.target.value}))} className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500" />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-xs text-slate-400">联系电话</label>
                                <input value={org.phone} onChange={(e)=>setOrg(o=>({...o,phone:e.target.value}))} className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500" />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-xs text-slate-400">地址</label>
                                <input value={org.address} onChange={(e)=>setOrg(o=>({...o,address:e.target.value}))} className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500" />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-xs text-slate-400">统一社会信用代码</label>
                                <input value={org.taxId} onChange={(e)=>setOrg(o=>({...o,taxId:e.target.value}))} className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500" />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-xs text-slate-400">许可证编号</label>
                                <input value={org.licenseNo} onChange={(e)=>setOrg(o=>({...o,licenseNo:e.target.value}))} className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500" />
                            </div>
                            <div className="md:col-span-2">
                                <button onClick={saveOrg} className="flex items-center gap-2 px-4 py-2 rounded bg-blue-600 hover:bg-blue-500 text-white text-sm">
                                    <Building2 className="w-4 h-4" />保存资料
                                </button>
                            </div>
                        </div>
                    )}

                    {accountTab === 'messages' && (
                        <div>
                            {!detailMsg ? (
                                <div className="bg-slate-900 border border-slate-700 rounded-lg">
                                    <div className="flex items-center justify-between p-3 border-b border-slate-800">
                                        <div className="flex items-center gap-2 text-sm text-slate-300"><Bell className="w-4 h-4" />我的消息</div>
                                        <div className="flex items-center gap-2">
                                            <label className="flex items-center gap-2 text-xs text-slate-300">
                                                <input type="checkbox" className="accent-blue-500" checked={selectedMsgIds.length===messages.length && messages.length>0} onChange={toggleSelectAll} />
                                                全选
                                            </label>
                                            <button onClick={deleteSelected} className="text-xs px-2 py-1 rounded bg-red-600/20 text-red-200 hover:bg-red-600/30 flex items-center gap-1">
                                                <Trash2 className="w-3 h-3" />删除选中
                                            </button>
                                        </div>
                                    </div>
                                    <div className="p-3">
                                        <div className="overflow-x-auto">
                                            <table className="min-w-full text-sm">
                                                <thead>
                                                    <tr className="text-left text-slate-400">
                                                        <th className="py-2 pr-3">选择</th>
                                                        <th className="py-2 pr-3">类型</th>
                                                        <th className="py-2 pr-3">标题</th>
                                                        <th className="py-2 pr-3">时间</th>
                                                        <th className="py-2 pr-3">状态</th>
                                                        <th className="py-2 pr-3">操作</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {messages.length===0 ? (
                                                        <tr><td colSpan="6" className="py-4 text-center text-slate-500">暂无消息</td></tr>
                                                    ) : (
                                                        messages.map(m => (
                                                            <tr key={m.id} className="border-t border-slate-800">
                                                                <td className="py-2 pr-3">
                                                                    <input type="checkbox" className="accent-blue-500" checked={selectedMsgIds.includes(m.id)} onChange={()=>toggleSelectOne(m.id)} />
                                                                </td>
                                                                <td className="py-2 pr-3">
                                                                    <div className="flex items-center gap-2">
                                                                        {m.type==='企业认证' && <Building2 className="w-4 h-4 text-blue-400" />}
                                                                        {m.type==='审核通过' && <CheckCircle className="w-4 h-4 text-green-400" />}
                                                                        {m.type==='审核不通过' && <AlertCircle className="w-4 h-4 text-yellow-400" />}
                                                                        {m.type==='修改密码' && <Key className="w-4 h-4 text-purple-400" />}
                                                                        {m.type==='绑定邮箱' && <Mail className="w-4 h-4 text-cyan-400" />}
                                                                        <span className="text-slate-300">{m.type}</span>
                                                                    </div>
                                                                </td>
                                                                <td className="py-2 pr-3 text-slate-200">{m.title}</td>
                                                                <td className="py-2 pr-3 text-slate-400">{m.time}</td>
                                                                <td className="py-2 pr-3">
                                                                    <span className={`${m.read?'text-slate-400':'text-blue-400'} text-xs`}>{m.read?'已读':'未读'}</span>
                                                                </td>
                                                                <td className="py-2 pr-3">
                                                                    <div className="flex items-center gap-2">
                                                                        <button onClick={()=>viewDetail(m)} className="text-xs px-2 py-1 rounded bg-blue-600/20 text-blue-200 hover:bg-blue-600/30 flex items-center gap-1">
                                                                            <Eye className="w-3 h-3" />查看
                                                                        </button>
                                                                        <button onClick={()=>deleteOne(m.id)} className="text-xs px-2 py-1 rounded bg-red-600/20 text-red-200 hover:bg-red-600/30 flex items-center gap-1">
                                                                            <Trash2 className="w-3 h-3" />删除
                                                                        </button>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        ))
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="bg-slate-900 border border-slate-700 rounded-lg p-4">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-2 text-sm text-slate-300">
                                            {detailMsg.type==='企业认证' && <Building2 className="w-4 h-4 text-blue-400" />}
                                            {detailMsg.type==='审核通过' && <CheckCircle className="w-4 h-4 text-green-400" />}
                                            {detailMsg.type==='审核不通过' && <AlertCircle className="w-4 h-4 text-yellow-400" />}
                                            {detailMsg.type==='修改密码' && <Key className="w-4 h-4 text-purple-400" />}
                                            {detailMsg.type==='绑定邮箱' && <Mail className="w-4 h-4 text-cyan-400" />}
                                            <span>{detailMsg.type}</span>
                                        </div>
                                        <button onClick={()=>setDetailMsg(null)} className="text-xs px-2 py-1 rounded bg-slate-700 text-slate-200 hover:bg-slate-600">返回列表</button>
                                    </div>
                                    <div className="text-lg font-semibold text-white mb-2">{detailMsg.title}</div>
                                    <div className="text-xs text-slate-400 mb-4">{detailMsg.time}</div>
                                    <div className="text-sm text-slate-200 whitespace-pre-line">{detailMsg.content}</div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </main>
            )}

            {helpInfo.open && (
                <div className="fixed top-16 right-6 z-30 max-w-sm bg-slate-800 border border-slate-700 rounded-lg shadow-xl">
                    <div className="px-4 py-3 border-b border-slate-700 flex items-center justify-between">
                        <div className="text-sm font-semibold text-white">{helpInfo.title}</div>
                        <button onClick={closeHelp} className="text-xs px-2 py-1 rounded bg-slate-700 text-slate-200 hover:bg-slate-600">关闭</button>
                    </div>
                    <div className="px-4 py-3 text-sm text-slate-200">{helpInfo.desc}</div>
                </div>
            )}

            {resultModal.open && (
                <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50">
                    <div className="w-[520px] bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-2xl">
                        <div className="text-lg font-bold text-white mb-2">{resultModal.status==='success'?'适配成功':'适配失败'}</div>
                        <div className="text-sm text-slate-300 mb-4">{resultModal.status==='success'?'验证报告已生成，可查看详细指标与通过率。':'请查看诊断报告与日志，修复依赖冲突或驱动版本后重试。'}</div>
                        <div className="flex gap-3">
                            <button onClick={viewReport} className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-500 text-white text-sm">查看报告</button>
                            <button onClick={retryTask} className="px-4 py-2 rounded bg-amber-600 hover:bg-amber-500 text-white text-sm">重试</button>
                        </div>
                    </div>
                </div>
            )}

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
