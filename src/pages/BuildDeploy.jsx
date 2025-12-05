import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Play, Pause, RotateCw, Download, Cpu } from 'lucide-react';

const MOCK_BUILD_LOGS = [
    "> [Step 1/5] Checking build environment...",
    "  -- Python version: 3.8.10 detected",
    "  -- Cmake version: 3.20.2 detected",
    "  -- Ninja detected",
    "> [Step 2/5] Configuring PyTorch build...",
    "  -- Caffe2: OFF",
    "  -- USE_ROCM: OFF",
    "  -- USE_CUDA: OFF",
    "  -- USE_NPU: ON (Huawei Ascend detected)",
    "  -- USE_MKLDNN: OFF (ARM64 architecture)",
    "> [Step 3/5] Compiling C++ extensions...",
    "  [ 1%] Building CXX object caffe2/CMakeFiles/torch_cpu.dir/__/aten/src/ATen/native/cpu/AdaptiveAvgPoolKernel.cpp.o",
    "  [ 2%] Building CXX object caffe2/CMakeFiles/torch_cpu.dir/__/aten/src/ATen/native/cpu/AdaptiveMaxPoolKernel.cpp.o",
    "  [ 3%] Building CXX object caffe2/CMakeFiles/torch_cpu.dir/__/aten/src/ATen/native/cpu/AvgPoolKernel.cpp.o",
    "  ... (suppressing 1200 lines)",
    "  [85%] Linking CXX shared library ../lib/libtorch_cpu.so",
    "> [Step 4/5] Building Python bindings...",
    "  building 'torch._C' extension",
    "  gcc -pthread -Wno-unused-result -Wsign-compare -DNDEBUG -g -fwrapv -O3 -Wall -fPIC -I... -c torch/csrc/stub.c -o build/temp.linux-aarch64-3.8/torch/csrc/stub.o",
    "> [Step 5/5] Packaging wheel...",
    "  creating 'dist/torch-1.11.0a0+git34f32-cp38-cp38-linux_aarch64.whl' and adding 'torch-1.11.0a0+git34f32-cp38-cp38-linux_aarch64.whl' to it",
    "  adding 'torch/__init__.py'",
    "  adding 'torch/_C.cpython-38-aarch64-linux-gnu.so'",
    "[SUCCESS] Build completed in 12m 34s."
];

export default function BuildDeploy() {
  const [logs, setLogs] = useState([]);
  const [isBuilding, setIsBuilding] = useState(false);
  const logsEndRef = useRef(null);

  useEffect(() => {
      if(isBuilding && logs.length < MOCK_BUILD_LOGS.length) {
          const timeout = setTimeout(() => {
              setLogs(prev => [...prev, MOCK_BUILD_LOGS[prev.length]]);
          }, 800);
          return () => clearTimeout(timeout);
      } else if (logs.length >= MOCK_BUILD_LOGS.length) {
          setIsBuilding(false);
      }
  }, [isBuilding, logs]);

  const startBuild = () => {
      setLogs([]);
      setIsBuilding(true);
  }

  useEffect(() => {
      logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">构建与部署</h1>
          <p className="text-slate-400">执行自动化编译流水线，生成适配目标环境的二进制包。</p>
        </div>
        <div className="flex gap-3">
            <button
                onClick={startBuild}
                disabled={isBuilding}
                className={`flex items-center gap-2 px-4 py-2 rounded font-medium transition-colors ${isBuilding ? 'bg-slate-700 text-slate-500' : 'bg-green-600 hover:bg-green-500 text-white shadow-lg shadow-green-600/20'}`}
            >
                {isBuilding ? <RotateCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                {isBuilding ? '构建中...' : '开始构建'}
            </button>
            <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded border border-slate-700 flex items-center gap-2">
                <Download className="w-4 h-4" />
                导出日志
            </button>
        </div>
      </div>

      <div className="flex-1 bg-slate-950 rounded-xl border border-slate-800 overflow-hidden flex flex-col shadow-2xl">
          <div className="bg-slate-900 px-4 py-2 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-slate-400" />
                  <span className="text-xs font-mono text-slate-400">builder@adapter-node-01:~/workspace/pytorch</span>
              </div>
              <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
              </div>
          </div>
          <div className="flex-1 p-4 font-mono text-sm text-slate-300 overflow-y-auto custom-scrollbar">
              {logs.length === 0 && !isBuilding && (
                  <div className="h-full flex items-center justify-center text-slate-600">
                      等待启动构建任务...
                  </div>
              )}
              {logs.map((log, i) => (
                  <div key={i} className="mb-1 break-all">
                      <span className="text-slate-600 mr-3">{new Date().toLocaleTimeString()}</span>
                      <span className={log.startsWith('>') ? 'text-blue-400 font-bold' : log.includes('[SUCCESS]') ? 'text-green-400' : ''}>{log}</span>
                  </div>
              ))}
              <div ref={logsEndRef} />
          </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg flex items-center justify-between">
              <div>
                  <div className="text-xs text-slate-500 mb-1">CPU Usage</div>
                  <div className="text-xl font-bold text-white">82%</div>
              </div>
              <Cpu className="w-8 h-8 text-slate-700" />
          </div>
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg flex items-center justify-between">
              <div>
                  <div className="text-xs text-slate-500 mb-1">Memory</div>
                  <div className="text-xl font-bold text-white">14.2 GB</div>
              </div>
              <div className="h-8 w-8 rounded-full border-2 border-purple-500 border-t-transparent animate-spin"></div>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg flex items-center justify-between">
              <div>
                  <div className="text-xs text-slate-500 mb-1">Disk I/O</div>
                  <div className="text-xl font-bold text-white">450 MB/s</div>
              </div>
              <ActivityIcon />
          </div>
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg flex items-center justify-between">
              <div>
                  <div className="text-xs text-slate-500 mb-1">Build Time</div>
                  <div className="text-xl font-bold text-white">00:12:34</div>
              </div>
          </div>
      </div>
    </div>
  );
}

const ActivityIcon = () => (
    <svg className="w-8 h-8 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
    </svg>
)
