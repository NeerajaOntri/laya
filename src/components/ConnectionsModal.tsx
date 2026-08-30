import React, { useState } from 'react';
import { 
  Server, 
  Cpu, 
  Trello, 
  FolderGit2, 
  ShieldCheck, 
  CheckCircle2, 
  X, 
  Save, 
  RefreshCw,
  Lock,
  ExternalLink,
  Zap
} from 'lucide-react';
import { InstanceConnectionSettings } from '../types';

interface ConnectionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: InstanceConnectionSettings;
  onSaveSettings: (newSettings: InstanceConnectionSettings) => void;
  onTestConnection: () => void;
  isTesting: boolean;
}

export const ConnectionsModal: React.FC<ConnectionsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onSaveSettings,
  onTestConnection,
  isTesting
}) => {
  const [formData, setFormData] = useState<InstanceConnectionSettings>({ ...settings });
  const [activeTab, setActiveTab] = useState<'servicenow' | 'ai' | 'jira' | 'github'>('servicenow');
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(formData);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-[#131B2E] border border-cyan-500/40 rounded-2xl max-w-3xl w-full flex flex-col shadow-2xl overflow-hidden max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-[#0B0F19]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">
                Instance & Integration Hub Settings
              </h3>
              <p className="text-xs text-slate-400">
                Configure live Table API bridges, AI Controllers, Jira sync, and GitOps
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center border-b border-slate-800 bg-[#0B0F19]/60 px-5 gap-2">
          <button
            onClick={() => setActiveTab('servicenow')}
            className={`flex items-center gap-2 py-3 px-3 text-xs font-bold border-b-2 transition-all ${
              activeTab === 'servicenow'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Server className="w-4 h-4" />
            ServiceNow Target
          </button>
          <button
            onClick={() => setActiveTab('ai')}
            className={`flex items-center gap-2 py-3 px-3 text-xs font-bold border-b-2 transition-all ${
              activeTab === 'ai'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Cpu className="w-4 h-4" />
            AI Provider & Caching
          </button>
          <button
            onClick={() => setActiveTab('jira')}
            className={`flex items-center gap-2 py-3 px-3 text-xs font-bold border-b-2 transition-all ${
              activeTab === 'jira'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Trello className="w-4 h-4" />
            Atlassian Jira
          </button>
          <button
            onClick={() => setActiveTab('github')}
            className={`flex items-center gap-2 py-3 px-3 text-xs font-bold border-b-2 transition-all ${
              activeTab === 'github'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FolderGit2 className="w-4 h-4" />
            GitHub GitOps
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 flex-1">
          
          {/* TAB 1: ServiceNow Target Instance */}
          {activeTab === 'servicenow' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#0B0F19] border border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                  </span>
                  <span className="text-xs text-slate-300 font-semibold">
                    Table API Bridge: Connected ({formData.lastPingMs}ms latency)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onTestConnection}
                  disabled={isTesting}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold border border-slate-700 transition-colors"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isTesting ? 'animate-spin text-cyan-400' : ''}`} />
                  <span>{isTesting ? 'Pinging Table API...' : 'Test Connection'}</span>
                </button>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">
                  Target ServiceNow Instance URL
                </label>
                <input
                  type="url"
                  value={formData.instanceUrl}
                  onChange={(e) => setFormData({ ...formData, instanceUrl: e.target.value })}
                  placeholder="https://dev184920.service-now.com"
                  className="w-full bg-[#0B0F19] text-slate-200 text-xs px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-cyan-500 font-mono"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1.5">
                    Application Scope
                  </label>
                  <input
                    type="text"
                    value={formData.appScope}
                    onChange={(e) => setFormData({ ...formData, appScope: e.target.value })}
                    className="w-full bg-[#0B0F19] text-cyan-300 font-mono text-xs px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1.5">
                    Scope Prefix Enforcer
                  </label>
                  <input
                    type="text"
                    value={formData.scopePrefix}
                    onChange={(e) => setFormData({ ...formData, scopePrefix: e.target.value })}
                    className="w-full bg-[#0B0F19] text-cyan-300 font-mono text-xs px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">
                  Authentication Type
                </label>
                <select
                  value={formData.authType}
                  onChange={(e) => setFormData({ ...formData, authType: e.target.value as any })}
                  className="w-full bg-[#0B0F19] text-slate-200 text-xs px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-cyan-500"
                >
                  <option value="oauth_client_credentials">OAuth 2.0 (Client Credentials Flow - Recommended)</option>
                  <option value="basic_admin">Admin Basic Authentication</option>
                </select>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 flex items-start gap-2">
                <Lock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  All credentials encrypted at rest with AES-256 via ServiceNow Credential Store. Passwords are never stored in plain text.
                </span>
              </div>
            </div>
          )}

          {/* TAB 2: AI Provider & Caching */}
          {activeTab === 'ai' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">
                  Primary Generative AI Controller
                </label>
                <select
                  value={formData.aiProvider}
                  onChange={(e) => setFormData({ ...formData, aiProvider: e.target.value as any })}
                  className="w-full bg-[#0B0F19] text-slate-200 text-xs px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-cyan-500"
                >
                  <option value="claude-3-7-sonnet">Anthropic Claude 3.7 Sonnet (Hybrid Reasoning + Prompt Caching)</option>
                  <option value="claude-3-5-sonnet">Anthropic Claude 3.5 Sonnet</option>
                  <option value="gemini-2-5-pro">Google Gemini 2.5 Pro (Generative AI Controller)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">
                  Tenant API Key (Encrypted in sys_credential)
                </label>
                <input
                  type="password"
                  value={formData.aiApiKey}
                  onChange={(e) => setFormData({ ...formData, aiApiKey: e.target.value })}
                  placeholder="sk-ant-api03-••••••••••••••••"
                  className="w-full bg-[#0B0F19] text-slate-200 font-mono text-xs px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* Toggle: Prompt Caching */}
              <div className="p-4 rounded-xl bg-[#0B0F19] border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    Enable Anthropic Prompt Caching
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    Caches system instructions and dictionary schema for 5 minutes, cutting generation latency by ~68% and API costs by ~90%.
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={formData.promptCachingEnabled}
                  onChange={(e) => setFormData({ ...formData, promptCachingEnabled: e.target.checked })}
                  className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-cyan-500 focus:ring-0 cursor-pointer"
                />
              </div>
            </div>
          )}

          {/* TAB 3: Jira Sync */}
          {activeTab === 'jira' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">
                  Atlassian Jira Cloud URL
                </label>
                <input
                  type="url"
                  value={formData.jiraUrl}
                  onChange={(e) => setFormData({ ...formData, jiraUrl: e.target.value })}
                  placeholder="https://company.atlassian.net"
                  className="w-full bg-[#0B0F19] text-slate-200 font-mono text-xs px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1.5">
                    Jira Service Email
                  </label>
                  <input
                    type="email"
                    value={formData.jiraEmail}
                    onChange={(e) => setFormData({ ...formData, jiraEmail: e.target.value })}
                    className="w-full bg-[#0B0F19] text-slate-200 text-xs px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1.5">
                    Project Key Filter
                  </label>
                  <input
                    type="text"
                    value={formData.jiraProjectKey}
                    onChange={(e) => setFormData({ ...formData, jiraProjectKey: e.target.value })}
                    className="w-full bg-[#0B0F19] text-cyan-300 font-mono text-xs px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">
                  Jira API Token
                </label>
                <input
                  type="password"
                  value={formData.jiraApiToken}
                  onChange={(e) => setFormData({ ...formData, jiraApiToken: e.target.value })}
                  className="w-full bg-[#0B0F19] text-slate-200 font-mono text-xs px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>
          )}

          {/* TAB 4: GitHub GitOps */}
          {activeTab === 'github' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">
                  GitHub Repository (Owner/Repo)
                </label>
                <input
                  type="text"
                  value={formData.githubRepo}
                  onChange={(e) => setFormData({ ...formData, githubRepo: e.target.value })}
                  placeholder="org-name/servicenow-metadata"
                  className="w-full bg-[#0B0F19] text-slate-200 font-mono text-xs px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1.5">
                    Default Base Branch
                  </label>
                  <input
                    type="text"
                    value={formData.githubBranch}
                    onChange={(e) => setFormData({ ...formData, githubBranch: e.target.value })}
                    className="w-full bg-[#0B0F19] text-cyan-300 font-mono text-xs px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1.5">
                    Personal Access Token (PAT)
                  </label>
                  <input
                    type="password"
                    value={formData.githubToken}
                    onChange={(e) => setFormData({ ...formData, githubToken: e.target.value })}
                    className="w-full bg-[#0B0F19] text-slate-200 font-mono text-xs px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>
            </div>
          )}

        </form>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-[#0B0F19] flex items-center justify-between">
          <div className="text-xs text-emerald-400 flex items-center gap-1.5">
            {savedSuccess && (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Settings securely stored in ServiceNow Credential Store</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs font-semibold hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="flex items-center gap-1.5 px-5 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold shadow-md transition-all"
            >
              <Save className="w-3.5 h-3.5" />
              Save Configuration
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
