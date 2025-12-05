import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

const PERFORMANCE_DATA = [
  { name: 'ResNet50', baseline: 100, current: 98 },
  { name: 'BERT-Base', baseline: 100, current: 95 },
  { name: 'YOLOv5', baseline: 100, current: 102 },
  { name: 'MobileNet', baseline: 100, current: 99 },
];

const COMPATIBILITY_DATA = [
  { subject: '算子覆盖率', A: 98, fullMark: 100 },
  { subject: '精度损失', A: 95, fullMark: 100 },
  { subject: '显存占用', A: 85, fullMark: 100 },
  { subject: '编译速度', A: 70, fullMark: 100 },
  { subject: '推理吞吐', A: 92, fullMark: 100 },
];

const TEST_RESULTS = [
    { id: 'T-001', suite: 'Unit Tests (Core)', tests: 4520, passed: 4518, failed: 2, duration: '4m 12s' },
    { id: 'T-002', suite: 'Operator Tests (NPU)', tests: 890, passed: 885, failed: 5, duration: '12m 45s' },
    { id: 'T-003', suite: 'Model Zoo Integration', tests: 45, passed: 45, failed: 0, duration: '35m 10s' },
];

export default function Verification() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">自动化验证报告</h1>
          <p className="text-slate-400">多维度验证适配后的框架稳定性、兼容性与性能表现。</p>
        </div>
        <div className="flex gap-3">
             <span className="px-3 py-1 bg-green-900/30 text-green-400 border border-green-500/30 rounded flex items-center gap-2">
                 <CheckCircle className="w-4 h-4" /> 验证通过
             </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-white mb-6">推理性能对比 (vs x86 Baseline)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PERFORMANCE_DATA} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                <XAxis type="number" stroke="#94a3b8" />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" width={80} />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                    itemStyle={{ color: '#f8fafc' }}
                />
                <Legend />
                <Bar dataKey="baseline" name="Baseline (x86/GPU)" fill="#475569" radius={[0, 4, 4, 0]} />
                <Bar dataKey="current" name="Current (ARM/NPU)" fill="#3b82f6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Radar Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-white mb-6">综合能力评估雷达</h3>
          <div className="h-[300px] w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={COMPATIBILITY_DATA}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" />
                <Radar
                  name="Adapter Capabilities"
                  dataKey="A"
                  stroke="#10b981"
                  strokeWidth={2}
                  fill="#10b981"
                  fillOpacity={0.3}
                />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Test Results Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-white">测试套件执行详情</h3>
              <span className="text-xs text-slate-500">Last run: 20 mins ago</span>
          </div>
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-800 text-slate-300 uppercase font-medium">
              <tr>
                <th className="px-6 py-4">Test ID</th>
                <th className="px-6 py-4">Suite Name</th>
                <th className="px-6 py-4 text-center">Total Tests</th>
                <th className="px-6 py-4 text-center">Passed</th>
                <th className="px-6 py-4 text-center">Failed</th>
                <th className="px-6 py-4 text-right">Duration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-400">
              {TEST_RESULTS.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                      <td className="px-6 py-4 font-mono text-white">{row.id}</td>
                      <td className="px-6 py-4 font-medium">{row.suite}</td>
                      <td className="px-6 py-4 text-center">{row.tests}</td>
                      <td className="px-6 py-4 text-center text-green-500">{row.passed}</td>
                      <td className="px-6 py-4 text-center text-red-500 font-bold">{row.failed}</td>
                      <td className="px-6 py-4 text-right font-mono">{row.duration}</td>
                  </tr>
              ))}
            </tbody>
          </table>
      </div>
    </div>
  );
}
