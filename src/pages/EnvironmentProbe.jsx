import React from 'react';
import { Search, Server, Cpu, HardDrive, AlertTriangle, CheckCircle2, Info } from 'lucide-react';

const ProbeItem = ({ label, value, status }) => (
  <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded border border-slate-700 hover:bg-slate-800 transition-colors">
    <span className="text-slate-400 text-sm">{label}</span>
    <div className="flex items-center gap-2">
      <span className="text-slate-200 font-mono text-sm">{value}</span>
      {status === 'ok' && <CheckCircle2 className="w-4 h-4 text-green-500" />}
      {status === 'warn' && <AlertTriangle className="w-4 h-4 text-yellow-500" />}
      {status === 'info' && <Info className="w-4 h-4 text-blue-500" />}
    </div>
  </div>
);

export default function EnvironmentProbe() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">环境探查与诊断</h1>
          <p className="text-slate-400">全系统深度扫描，识别软硬件依赖与潜在冲突。</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg flex items-center gap-2 shadow-lg shadow-blue-600/20">
          <Search className="w-4 h-4" />
          重新扫描环境
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Hardware Info */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-purple-400" />
            硬件架构识别
          </h3>
          <div className="space-y-3">
            <ProbeItem label="CPU 架构" value="aarch64 (Kunpeng 920)" status="ok" />
            <ProbeItem label="核心数" value="64 Cores" status="ok" />
            <ProbeItem label="加速卡 (NPU)" value="Huawei Ascend 910B" status="ok" />
            <ProbeItem label="PCIe 拓扑" value="Root Complex -> NPU" status="info" />
            <ProbeItem label="内存总容量" value="256 GB DDR4" status="ok" />
          </div>
        </div>

        {/* OS Info */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Server className="w-5 h-5 text-blue-400" />
            操作系统环境
          </h3>
          <div className="space-y-3">
            <ProbeItem label="OS 发行版" value="Kylin Linux Advanced Server V10" status="ok" />
            <ProbeItem label="内核版本" value="4.19.90-24.4.v2101.ky10" status="ok" />
            <ProbeItem label="GCC 版本" value="7.3.0" status="warn" />
            <ProbeItem label="Glibc 版本" value="2.28" status="ok" />
            <ProbeItem label="Python 环境" value="3.7.9 (System Default)" status="warn" />
          </div>
        </div>

        {/* Storage & IO */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <HardDrive className="w-5 h-5 text-green-400" />
            存储与I/O
          </h3>
          <div className="space-y-3">
            <ProbeItem label="Root 分区" value="/ (ext4, 80% free)" status="ok" />
            <ProbeItem label="Data 分区" value="/data (xfs, 1.2TB)" status="ok" />
            <ProbeItem label="Swap 状态" value="Active (16GB)" status="ok" />
            <ProbeItem label="网络适配器" value="Mellanox ConnectX-5" status="ok" />
          </div>
        </div>
      </div>

      {/* Dependency Matrix */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">关键依赖库扫描矩阵</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-800 text-slate-300 uppercase font-medium">
              <tr>
                <th className="px-4 py-3 rounded-tl-lg">依赖库名称</th>
                <th className="px-4 py-3">检测版本</th>
                <th className="px-4 py-3">目标框架需求 (PyTorch 1.11)</th>
                <th className="px-4 py-3">状态</th>
                <th className="px-4 py-3 rounded-tr-lg">处理建议</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-400">
              <tr>
                <td className="px-4 py-3 font-mono text-white">OpenBLAS</td>
                <td className="px-4 py-3">0.3.9</td>
                <td className="px-4 py-3">>= 0.3.10</td>
                <td className="px-4 py-3 text-yellow-500 flex items-center gap-1"><AlertTriangle className="w-3 h-3"/> 版本过低</td>
                <td className="px-4 py-3">建议升级至 0.3.20 (源码编译)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-mono text-white">Ascend Driver</td>
                <td className="px-4 py-3">21.0.4</td>
                <td className="px-4 py-3">>= 21.0.2</td>
                <td className="px-4 py-3 text-green-500 flex items-center gap-1"><CheckCircle2 className="w-3 h-3"/> 兼容</td>
                <td className="px-4 py-3">-</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-mono text-white">CMake</td>
                <td className="px-4 py-3">3.12.0</td>
                <td className="px-4 py-3">>= 3.18.0</td>
                <td className="px-4 py-3 text-red-500 flex items-center gap-1"><AlertTriangle className="w-3 h-3"/> 不兼容</td>
                <td className="px-4 py-3">必需升级 (自动构建环境准备)</td>
              </tr>
               <tr>
                <td className="px-4 py-3 font-mono text-white">Protobuf</td>
                <td className="px-4 py-3">3.6.1</td>
                <td className="px-4 py-3">3.6.1</td>
                <td className="px-4 py-3 text-green-500 flex items-center gap-1"><CheckCircle2 className="w-3 h-3"/> 兼容</td>
                <td className="px-4 py-3">-</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
