import React from 'react';
import { 
  Server, 
  ShieldCheck, 
  Sparkles, 
  GitBranch, 
  CheckCircle2, 
  Settings, 
  Layers, 
  Code2, 
  Trello, 
  Activity,
  ChevronDown
} from 'lucide-react';
import { Environment, DeploymentMode, UserRole } from '../types';

interface HeaderProps {
  activeTab: 'telemetry' | 'lifecycle' | 'jira' | 'architecture' | 'connections';
  setActiveTab: (tab: 'telemetry' | 'lifecycle' | 'jira' | 'architecture' | 'connections') => void;
  environment: Environment;
  setEnvironment: (env: Environment) => void;
  deploymentMode: DeploymentMode;
  setDeploymentMode: (mode: DeploymentMode) => void;
  userRole: UserRole;
  currentScope: string;
  isConnected: boolean;
  latencyMs: number;
  openConnectionsModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  environment,
  setEnvironment,
  deploymentMode,
  setDeploymentMode,
  userRole,
  currentScope,
  isConnected,
  latencyMs,
  openConnectionsModal
}) => {
  return (
    <header className="sticky top-0 z-50 bg-[#0B0F19]/90 backdrop-blur-md border-b border-slate-800/80 px-4 lg:px-6 py-3">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Left Branding */}
        <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('telemetry')}>
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 via-blue-600/30 to-indigo-900/40 border border-cyan-500/40 shadow-[0_0_20px_rgba(6,182,212,0.25)]">
              <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
              <div className="absolute -inset-0.5 rounded-xl bg-cyan-400/20 blur-sm -z-10" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-extrabold tracking-wider bg-gradient-to-r from-white via-slate-100 to-cyan-300 bg-clip-text text-transparent font-mono">
                  LAYA
                </span>
                <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase rounded-full bg-cyan-950/80 border border-cyan-500/50 text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.3)]">
                  SN-Native
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">AI-Native Metadata Engine for ServiceNow</p>
            </div>
          </div>

          {/* Primary Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#131B2E]/90 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('telemetry')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'telemetry'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              Instance Telemetry
            </button>
            <button
              onClick={() => setActiveTab('lifecycle')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'lifecycle'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              4-Step Workbench
            </button>
            <button
              onClick={() => setActiveTab('jira')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'jira'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Trello className="w-3.5 h-3.5" />
              Jira Backlog Sync
            </button>
            <button
              onClick={() => setActiveTab('architecture')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'architecture'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              Script Includes & Specs
            </button>
          </nav>
        </div>

        {/* Right Controls & Indicators */}
        <div className="flex items-center flex-wrap gap-2.5 w-full md:w-auto justify-end">
          
          {/* Deployment Mode Switcher (SaaS vs Self-Hosted) */}
          <div className="flex items-center bg-[#131B2E] rounded-lg p-0.5 border border-slate-800 text-[11px]">
            <button
              onClick={() => setDeploymentMode('saas')}
              className={`px-2.5 py-1 rounded-md font-medium transition-all ${
                deploymentMode === 'saas'
                  ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 shadow-xs'
                  : 'text-slate-400 hover:text-slate-300'
              }`}
            >
              SaaS Multi-Tenant
            </button>
            <button
              onClick={() => setDeploymentMode('self-hosted')}
              className={`px-2.5 py-1 rounded-md font-medium transition-all ${
                deploymentMode === 'self-hosted'
                  ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 shadow-xs'
                  : 'text-slate-400 hover:text-slate-300'
              }`}
            >
              Self-Hosted Docker
            </button>
          </div>

          {/* Environment Switcher */}
          <div className="relative flex items-center">
            <select
              value={environment}
              onChange={(e) => setEnvironment(e.target.value as Environment)}
              className="appearance-none bg-[#1E293B] hover:bg-slate-800 text-slate-200 text-xs font-semibold pl-2.5 pr-7 py-1.5 rounded-lg border border-slate-700 focus:outline-none focus:border-cyan-500 transition-colors cursor-pointer"
            >
              <option value="dev">Dev (dev184920)</option>
              <option value="subprod">Sub-Prod (test-stage)</option>
              <option value="prod">Production (prod-primary)</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2 pointer-events-none" />
          </div>

          {/* Active Scope Badge */}
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-cyan-300">
            <GitBranch className="w-3 h-3 text-cyan-400" />
            <span>{currentScope}</span>
          </div>

          {/* Role Indicator */}
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-indigo-950/50 border border-indigo-800/40 text-[11px] font-semibold text-indigo-300">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
            <span>{userRole}</span>
          </div>

          {/* Live Ping & Settings Trigger */}
          <button
            onClick={openConnectionsModal}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#1E293B] hover:bg-slate-800 border border-slate-700/80 text-xs text-slate-200 transition-colors"
            title="Configure Target Instance & AI Integrations"
          >
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isConnected ? 'bg-emerald-400' : 'bg-red-400'}`} />
              <span className={`relative inline-flex rounded-full h-2 w-2 ${isConnected ? 'bg-emerald-500' : 'bg-red-500'}`} />
            </span>
            <span className="text-[11px] font-mono text-slate-300">{latencyMs}ms</span>
            <Settings className="w-3.5 h-3.5 text-slate-400" />
          </button>

        </div>

      </div>

      {/* Mobile Secondary Tab Navigation */}
      <div className="flex lg:hidden items-center justify-between gap-1 mt-2.5 pt-2 border-t border-slate-800/60 overflow-x-auto">
        <button
          onClick={() => setActiveTab('telemetry')}
          className={`px-3 py-1 text-xs font-semibold whitespace-nowrap rounded-md ${
            activeTab === 'telemetry' ? 'bg-cyan-500/20 text-cyan-300' : 'text-slate-400'
          }`}
        >
          Telemetry
        </button>
        <button
          onClick={() => setActiveTab('lifecycle')}
          className={`px-3 py-1 text-xs font-semibold whitespace-nowrap rounded-md ${
            activeTab === 'lifecycle' ? 'bg-cyan-500/20 text-cyan-300' : 'text-slate-400'
          }`}
        >
          4-Step Workbench
        </button>
        <button
          onClick={() => setActiveTab('jira')}
          className={`px-3 py-1 text-xs font-semibold whitespace-nowrap rounded-md ${
            activeTab === 'jira' ? 'bg-cyan-500/20 text-cyan-300' : 'text-slate-400'
          }`}
        >
          Jira Sync
        </button>
        <button
          onClick={() => setActiveTab('architecture')}
          className={`px-3 py-1 text-xs font-semibold whitespace-nowrap rounded-md ${
            activeTab === 'architecture' ? 'bg-cyan-500/20 text-cyan-300' : 'text-slate-400'
          }`}
        >
          Script Includes
        </button>
      </div>
    </header>
  );
};
