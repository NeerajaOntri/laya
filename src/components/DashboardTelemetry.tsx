import React from 'react';
import { 
  Activity, 
  Database, 
  Zap, 
  ShieldCheck, 
  FileCode2, 
  GitCommit, 
  CheckCircle, 
  AlertCircle, 
  ArrowUpRight, 
  Layers, 
  Sparkles,
  RefreshCw,
  Box,
  Cpu
} from 'lucide-react';
import { InstanceTelemetry, AuditLogEntry } from '../types';

interface DashboardTelemetryProps {
  telemetry: InstanceTelemetry;
  auditLogs: AuditLogEntry[];
  onStartNewPlan: () => void;
  onRefreshTelemetry: () => void;
}

export const DashboardTelemetry: React.FC<DashboardTelemetryProps> = ({
  telemetry,
  auditLogs,
  onStartNewPlan,
  onRefreshTelemetry
}) => {
  const apiPercent = Math.round((telemetry.apiQuotaUsed / telemetry.apiQuotaTotal) * 100);
  const storagePercent = Math.round((telemetry.dbStorageUsedGb / telemetry.dbStorageTotalGb) * 100);

  return (
    <div className="space-y-6">
      
      {/* Top Banner / Hero Summary */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#111827] via-[#1E293B] to-[#0F172A] border border-cyan-500/20 p-6 shadow-xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                ServiceNow Bridge Active
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {telemetry.instanceName}
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-bold text-white tracking-tight">
              AI-Native Metadata Deployment Workspace
            </h1>
            <p className="text-slate-300 text-sm mt-1 max-w-2xl">
              Seamlessly transition from natural language requirements and BRDs directly to verified, scoped ServiceNow metadata with zero manual boilerplate.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onRefreshTelemetry}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Sync Instance State
            </button>
            <button
              onClick={onStartNewPlan}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs shadow-[0_0_20px_rgba(6,182,212,0.35)] transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Sparkles className="w-4 h-4 text-slate-950" />
              Launch 4-Step Intake
            </button>
          </div>
        </div>
      </div>

      {/* Main Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Instance Health Score */}
        <div className="bg-[#1E293B]/70 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Instance Health</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">{telemetry.healthScore}</span>
            <span className="text-xs font-semibold text-slate-400">/ 100</span>
            <span className="ml-auto text-xs font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-800/50">
              Optimal
            </span>
          </div>
          {/* Progress Bar */}
          <div className="w-full bg-slate-800 h-2 rounded-full mt-3 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full rounded-full transition-all duration-1000"
              style={{ width: `${telemetry.healthScore}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-slate-400 mt-2">
            <span>Upgrade Readiness: <strong className="text-slate-200">{telemetry.upgradeReadiness}%</strong></span>
            <span>Purity: <strong className="text-slate-200">{telemetry.schemaPurity}%</strong></span>
          </div>
        </div>

        {/* REST API Quota Consumption */}
        <div className="bg-[#1E293B]/70 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">REST API Quota</span>
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Zap className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">{telemetry.apiQuotaUsed.toLocaleString()}</span>
            <span className="text-xs font-semibold text-slate-400">reqs</span>
          </div>
          {/* Progress Bar */}
          <div className="w-full bg-slate-800 h-2 rounded-full mt-3 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full transition-all duration-1000"
              style={{ width: `${apiPercent}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-slate-400 mt-2">
            <span>Limit: {telemetry.apiQuotaTotal.toLocaleString()}</span>
            <span className="font-semibold text-cyan-400">{apiPercent}% Used</span>
          </div>
        </div>

        {/* Database Storage Consumption */}
        <div className="bg-[#1E293B]/70 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">DB Storage</span>
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Database className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">{telemetry.dbStorageUsedGb}</span>
            <span className="text-xs font-semibold text-slate-400">GB</span>
          </div>
          {/* Progress Bar */}
          <div className="w-full bg-slate-800 h-2 rounded-full mt-3 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full transition-all duration-1000"
              style={{ width: `${storagePercent}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-slate-400 mt-2">
            <span>Capacity: {telemetry.dbStorageTotalGb} GB</span>
            <span className="font-semibold text-indigo-400">{storagePercent}% Utilized</span>
          </div>
        </div>

        {/* AI Prompt Caching Efficiency */}
        <div className="bg-[#1E293B]/70 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Prompt Caching</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Cpu className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">94.2%</span>
            <span className="text-xs font-semibold text-emerald-400">Hit Rate</span>
          </div>
          {/* Progress Bar */}
          <div className="w-full bg-slate-800 h-2 rounded-full mt-3 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-amber-500 to-emerald-400 h-full rounded-full transition-all duration-1000"
              style={{ width: '94.2%' }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-slate-400 mt-2">
            <span>Latency reduction: <strong className="text-slate-200">~68%</strong></span>
            <span className="font-semibold text-amber-400">Claude 3.7 Sonnet</span>
          </div>
        </div>

      </div>

      {/* Active ServiceNow Metadata Assets Breakdown */}
      <div className="bg-[#1E293B]/50 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-white">Active Scoped Metadata Inventory</h2>
            <p className="text-xs text-slate-400">Live reflection of target application scope metadata in dev184920</p>
          </div>
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 px-3 py-1 rounded-lg border border-cyan-800/40">
            Scope: x_sn_build_asset
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          
          <div className="bg-[#111827]/80 border border-slate-800/80 rounded-xl p-3.5 flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <Box className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium">Custom Tables</div>
              <div className="text-lg font-bold text-white">{telemetry.activeCustomTables}</div>
              <div className="text-[10px] text-slate-500 font-mono">sys_db_object</div>
            </div>
          </div>

          <div className="bg-[#111827]/80 border border-slate-800/80 rounded-xl p-3.5 flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium">Flow Studio</div>
              <div className="text-lg font-bold text-white">{telemetry.activeFlows}</div>
              <div className="text-[10px] text-slate-500 font-mono">sys_hub_flow</div>
            </div>
          </div>

          <div className="bg-[#111827]/80 border border-slate-800/80 rounded-xl p-3.5 flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <FileCode2 className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium">Script Includes</div>
              <div className="text-lg font-bold text-white">{telemetry.activeScriptIncludes}</div>
              <div className="text-[10px] text-slate-500 font-mono">sys_script_include</div>
            </div>
          </div>

          <div className="bg-[#111827]/80 border border-slate-800/80 rounded-xl p-3.5 flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Activity className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium">Business Rules</div>
              <div className="text-lg font-bold text-white">{telemetry.activeBusinessRules}</div>
              <div className="text-[10px] text-slate-500 font-mono">sys_script</div>
            </div>
          </div>

          <div className="bg-[#111827]/80 border border-slate-800/80 rounded-xl p-3.5 flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium">Access Controls</div>
              <div className="text-lg font-bold text-white">{telemetry.activeAcls}</div>
              <div className="text-[10px] text-slate-500 font-mono">sys_security_acl</div>
            </div>
          </div>

        </div>
      </div>

      {/* Live Audit Trail Table */}
      <div className="bg-[#1E293B]/70 border border-slate-800 rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-base font-bold text-white">Live Instance Audit & Deployment Trail</h2>
            <p className="text-xs text-slate-400">Captured in table <code className="text-cyan-300 font-mono">x_sn_build_audit_log</code> with before/after state snapshots</p>
          </div>
          <span className="text-xs text-slate-400 font-mono">
            {auditLogs.length} Recorded Transactions
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                <th className="pb-3 px-2">Status</th>
                <th className="pb-3 px-2">Action</th>
                <th className="pb-3 px-2">Target Metadata</th>
                <th className="pb-3 px-2">Class</th>
                <th className="pb-3 px-2">Update Set</th>
                <th className="pb-3 px-2">User</th>
                <th className="pb-3 px-2">Timestamp (UTC)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {auditLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-2">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-bold text-[10px] ${
                      log.status === 'SUCCESS' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                      log.status === 'WARNING' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' :
                      'bg-red-500/10 text-red-400 border border-red-500/30'
                    }`}>
                      {log.status === 'SUCCESS' ? <CheckCircle className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                      {log.status}
                    </span>
                  </td>
                  <td className="py-3 px-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                      log.action === 'CREATE' ? 'bg-blue-950 text-blue-300 border border-blue-800' :
                      'bg-purple-950 text-purple-300 border border-purple-800'
                    }`}>
                      {log.action}
                    </span>
                  </td>
                  <td className="py-3 px-2 font-mono font-semibold text-slate-200">
                    {log.targetMetadata}
                  </td>
                  <td className="py-3 px-2 font-mono text-slate-400">
                    {log.sysClassName}
                  </td>
                  <td className="py-3 px-2 text-slate-300 truncate max-w-xs" title={log.updateSet}>
                    {log.updateSet}
                  </td>
                  <td className="py-3 px-2 text-slate-400">
                    {log.user}
                  </td>
                  <td className="py-3 px-2 text-slate-500 font-mono">
                    {log.timestamp}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
