import React from 'react';
import { Save, RefreshCw, Globe, Shield, Lock } from 'lucide-react';

const SettingSection = ({ title, children }) => (
  <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-6">
    <h3 className="text-lg font-semibold text-white mb-4 border-b border-slate-800 pb-2">{title}</h3>
    <div className="space-y-4">
        {children}
    </div>
  </div>
);

const InputGroup = ({ label, type = "text", defaultValue, desc }) => (
    <div>
        <label className="block text-sm font-medium text-slate-300 mb-1">{label}</label>
        <input 
            type={type} 
            defaultValue={defaultValue}
            className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-slate-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
        />
        {desc && <p className="text-xs text-slate-500 mt-1">{desc}</p>}
    </div>
)

const ToggleGroup = ({ label, checked, desc }) => (
    <div className="flex items-start justify-between">
        <div>
            <label className="block text-sm font-medium text-slate-300">{label}</label>
            {desc && <p className="text-xs text-slate-500 mt-1">{desc}</p>}
        </div>
        <button className={`w-12 h-6 rounded-full p-1 transition-colors ${checked ? 'bg-blue-600' : 'bg-slate-700'}`}>
            <div className={`w-4 h-4 rounded-full bg-white transition-transform ${checked ? 'translate-x-6' : 'translate-x-0'}`}></div>
        </button>
    </div>
)

export default function Settings() {
  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">系统设置</h1>
        <div className="flex gap-3">
            <button className="px-4 py-2 bg-slate-800 text-slate-300 hover:text-white rounded flex items-center gap-2 border border-slate-700">
                <RefreshCw className="w-4 h-4" /> 重置
            </button>
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded flex items-center gap-2 shadow-lg shadow-blue-600/20">
                <Save className="w-4 h-4" /> 保存更改
            </button>
        </div>
      </div>

      <SettingSection title="适配源配置">
          <InputGroup 
            label="知识库 API 地址" 
            defaultValue="https://api.adapter-hub.internal/v2/knowledge-graph" 
            desc="用于获取最新的依赖映射规则与补丁索引。"
          />
          <InputGroup 
            label="Docker 镜像仓库 (SWR)" 
            defaultValue="swr.cn-central-221.ovai/adapter-images" 
          />
      </SettingSection>

      <SettingSection title="构建环境参数">
          <div className="grid grid-cols-2 gap-4">
            <InputGroup label="并发编译数 (Jobs)" type="number" defaultValue="64" />
            <InputGroup label="缓存目录限制 (GB)" type="number" defaultValue="50" />
          </div>
          <ToggleGroup 
            label="启用 ccache 编译加速" 
            checked={true} 
            desc="推荐开启，可显著缩短二次构建时间。"
          />
          <ToggleGroup 
            label="开启源码级调试符号" 
            checked={false} 
            desc="会显著增加构建产物体积，仅调试时开启。"
          />
      </SettingSection>

      <SettingSection title="安全与权限">
          <div className="flex items-center gap-4 p-3 bg-yellow-900/20 border border-yellow-600/30 rounded text-yellow-200 text-sm">
              <AlertTriangleIcon />
              <span>当前系统运行在 Root 权限模式下，请谨慎操作。</span>
          </div>
      </SettingSection>
    </div>
  );
}

const AlertTriangleIcon = () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
        <line x1="12" y1="9" x2="12" y2="13"></line>
        <line x1="12" y1="17" x2="12.01" y2="17"></line>
    </svg>
)
