import React from 'react';
import { GitBranch, ArrowRight, Box, Shield, Zap, Layers } from 'lucide-react';

const StrategyCard = ({ title, description, steps, active }) => (
  <div className={`p-6 rounded-xl border ${active ? 'bg-blue-900/20 border-blue-500/50' : 'bg-slate-900 border-slate-800'} transition-all`}>
    <div className="flex items-center justify-between mb-4">
      <h3 className={`text-lg font-bold ${active ? 'text-blue-100' : 'text-slate-300'}`}>{title}</h3>
      {active && <span className="px-2 py-1 bg-blue-600 text-white text-xs rounded">已选中策略</span>}
    </div>
    <p className="text-sm text-slate-400 mb-6">{description}</p>
    <div className="space-y-4 relative">
      <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-slate-800"></div>
      {steps.map((step, idx) => (
        <div key={idx} className="relative pl-10">
          <div className={`absolute left-0 w-6 h-6 rounded-full border-2 flex items-center justify-center text-[10px] font-bold bg-slate-900 z-10 ${active ? 'border-blue-500 text-blue-500' : 'border-slate-600 text-slate-600'}`}>
            {idx + 1}
          </div>
          <div className="text-sm font-medium text-slate-200">{step.action}</div>
          <div className="text-xs text-slate-500 mt-1">{step.detail}</div>
        </div>
      ))}
    </div>
  </div>
);

export default function Strategy() {
  return (
    <div className="space-y-8">
      <div className="max-w-3xl">
        <h1 className="text-2xl font-bold text-white mb-2">适配策略生成</h1>
        <p className="text-slate-400">基于环境探查结果与知识库规则，自动规划最佳适配路径。</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
           <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-lg flex items-center gap-4">
              <div className="p-3 bg-purple-900/30 rounded-lg border border-purple-500/30">
                 <Zap className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                 <h4 className="font-medium text-purple-100">智能推荐引擎</h4>
                 <p className="text-xs text-purple-300/70">根据 Kunpeng 920 + Ascend 910 特征，系统优先推荐“源码编译 + 算子替换”组合策略。</p>
              </div>
           </div>

          <StrategyCard
            active={true}
            title="策略 A: 深度源码适配 (推荐)"
            description="针对 ARM64 架构进行全量源码编译，并注入华为 Ascend 算子库。性能最优，但耗时较长。"
            steps={[
              { action: "构建隔离环境", detail: "创建 Python 3.8 虚拟环境，隔离系统依赖" },
              { action: "依赖链修复", detail: "编译安装 OpenBLAS 0.3.20, CMake 3.20" },
              { action: "Torch NPU 补丁注入", detail: "应用 Patch-v1.11-Ascend.diff" },
              { action: "全量编译", detail: "使用 -O3 -mcpu=tsv110 标志进行 GCC 编译" },
              { action: "算子映射", detail: "链接 libascendcl.so 至 Torch backend" }
            ]}
          />

          <StrategyCard
            active={false}
            title="策略 B: 容器化快速部署"
            description="拉取预编译的 Docker 镜像并进行轻量级驱动挂载。部署快，但可能存在内核版本微小差异导致的性能损耗。"
            steps={[
              { action: "拉取基础镜像", detail: "swr.cn-central-221.ovai/ascend-pytorch:1.11.0-ubuntu18.04" },
              { action: "驱动透传配置", detail: "配置 Docker runtime 为 nvidia-container-runtime (Ascend modified)" },
              { action: "环境变量适配", detail: "注入 PYTHONPATH 与 LD_LIBRARY_PATH" }
            ]}
          />
        </div>

        <div className="space-y-6">
           <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
              <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">决策因子分析</h3>
              <div className="space-y-4">
                 <div>
                    <div className="flex justify-between text-xs text-slate-400 mb-1">
                       <span>硬件匹配度</span>
                       <span className="text-green-400">98%</span>
                    </div>
                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                       <div className="h-full w-[98%] bg-green-500"></div>
                    </div>
                 </div>
                 <div>
                    <div className="flex justify-between text-xs text-slate-400 mb-1">
                       <span>OS内核兼容性</span>
                       <span className="text-blue-400">85%</span>
                    </div>
                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                       <div className="h-full w-[85%] bg-blue-500"></div>
                    </div>
                 </div>
                 <div>
                    <div className="flex justify-between text-xs text-slate-400 mb-1">
                       <span>编译器版本风险</span>
                       <span className="text-yellow-400">High</span>
                    </div>
                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                       <div className="h-full w-[40%] bg-yellow-500"></div>
                    </div>
                 </div>
              </div>
           </div>

           <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
              <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">预期产物</h3>
              <ul className="space-y-3 text-sm text-slate-400">
                 <li className="flex items-center gap-2">
                    <Box className="w-4 h-4 text-slate-500" />
                    <span>torch-1.11.0-cp38-linux_aarch64.whl</span>
                 </li>
                 <li className="flex items-center gap-2">
                    <Box className="w-4 h-4 text-slate-500" />
                    <span>torch_npu-1.11.0-cp38-linux_aarch64.whl</span>
                 </li>
                 <li className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-slate-500" />
                    <span>env_config_report.json</span>
                 </li>
              </ul>
           </div>
        </div>
      </div>
    </div>
  );
}
