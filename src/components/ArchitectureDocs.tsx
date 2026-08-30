import React, { useState } from 'react';
import { 
  Code2, 
  Copy, 
  Check, 
  Layers, 
  Server, 
  ShieldCheck, 
  Database, 
  Cpu, 
  ExternalLink,
  BookOpen,
  Terminal,
  FileCode
} from 'lucide-react';
import { SCRIPT_TEMPLATES } from '../data/scriptTemplates';

export const ArchitectureDocs: React.FC = () => {
  const [activeScript, setActiveScript] = useState<keyof typeof SCRIPT_TEMPLATES>('schemaAnalyzer');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(SCRIPT_TEMPLATES[activeScript]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                ServiceNow Native Script Includes & Architecture Blueprint
              </h2>
              <p className="text-xs text-slate-400">
                Production-grade Scoped JavaScript Script Includes conforming to ServiceNow Scoped App APIs (<code className="text-cyan-300 font-mono">GlideRecordSecure</code>, <code className="text-cyan-300 font-mono">sys_update_set</code>).
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-mono">
            Scope: <strong className="text-cyan-300">x_sn_build</strong>
          </span>
        </div>
      </div>

      {/* Architectural Layer Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        <div className="bg-[#1E293B]/70 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center gap-2 text-cyan-400 mb-2 font-bold text-xs">
            <Layers className="w-4 h-4" />
            <span>Layer 1: Schema Analyzer</span>
          </div>
          <h3 className="text-sm font-bold text-white mb-1">SNBuildSchemaAnalyzer</h3>
          <p className="text-xs text-slate-300">
            Queries live dictionary (<code className="text-slate-200 font-mono">sys_dictionary</code>, <code className="text-slate-200 font-mono">sys_db_object</code>), resolves superclass hierarchies, and validates foreign key references before generating plans.
          </p>
        </div>

        <div className="bg-[#1E293B]/70 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center gap-2 text-emerald-400 mb-2 font-bold text-xs">
            <Database className="w-4 h-4" />
            <span>Layer 2: Deployment Engine</span>
          </div>
          <h3 className="text-sm font-bold text-white mb-1">SNBuildDeploymentEngine</h3>
          <p className="text-xs text-slate-300">
            Dynamically initializes scoped Update Sets (<code className="text-slate-200 font-mono">sys_update_set</code>), applies Table API / GlideRecordSecure writes, and captures before/after rollback state snapshots.
          </p>
        </div>

        <div className="bg-[#1E293B]/70 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center gap-2 text-amber-400 mb-2 font-bold text-xs">
            <Cpu className="w-4 h-4" />
            <span>Layer 3: AI Controller Bridge</span>
          </div>
          <h3 className="text-sm font-bold text-white mb-1">SNBuildAIRestClient</h3>
          <p className="text-xs text-slate-300">
            Communicates with Claude 3.7 / Gemini with prompt caching enabled, retrieving AES-256 encrypted credentials from ServiceNow Credential Store with zero record data egress.
          </p>
        </div>

      </div>

      {/* Script Include Code Viewer */}
      <div className="bg-[#131B2E] border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        
        {/* Navigation Tabs for Scripts */}
        <div className="flex items-center justify-between p-3 bg-[#0B0F19] border-b border-slate-800 overflow-x-auto gap-2">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setActiveScript('schemaAnalyzer')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                activeScript === 'schemaAnalyzer'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              SNBuildSchemaAnalyzer.js
            </button>
            <button
              onClick={() => setActiveScript('deploymentEngine')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                activeScript === 'deploymentEngine'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              SNBuildDeploymentEngine.js
            </button>
            <button
              onClick={() => setActiveScript('aiRestClient')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                activeScript === 'aiRestClient'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              SNBuildAIRestClient.js
            </button>
            <button
              onClick={() => setActiveScript('jiraSyncService')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                activeScript === 'jiraSyncService'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              SNBuildJiraSyncService.js
            </button>
            <button
              onClick={() => setActiveScript('gitOpsService')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                activeScript === 'gitOpsService'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              SNBuildGitOpsService.js
            </button>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
            <span>{copied ? 'Copied to Clipboard' : 'Copy Script Include'}</span>
          </button>
        </div>

        {/* Code Content */}
        <div className="p-4 bg-[#0B0F19]/90 max-h-[500px] overflow-y-auto">
          <pre className="font-mono text-xs text-cyan-200/90 leading-relaxed selection:bg-cyan-500/30">
            {SCRIPT_TEMPLATES[activeScript]}
          </pre>
        </div>
      </div>

      {/* Dedicated Scoped Tables Specification */}
      <div className="bg-[#1E293B]/60 border border-slate-800 rounded-2xl p-6">
        <h3 className="text-base font-bold text-white mb-3 flex items-center gap-2">
          <Database className="w-4 h-4 text-cyan-400" />
          Dedicated LAYA Scoped Tables Dictionary
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          
          <div className="bg-[#111827] border border-slate-800 rounded-xl p-4">
            <div className="font-mono font-bold text-cyan-300 text-sm mb-1">x_sn_build_plan</div>
            <p className="text-slate-400 mb-2">Stores master requirement plans, target Update Sets, story points, and AI prompt metrics.</p>
            <div className="text-[11px] text-slate-500 font-mono">Fields: [title, scope, status, total_sp, prompt_tokens, cache_hit_ratio, update_set_id]</div>
          </div>

          <div className="bg-[#111827] border border-slate-800 rounded-xl p-4">
            <div className="font-mono font-bold text-cyan-300 text-sm mb-1">x_sn_build_plan_step</div>
            <p className="text-slate-400 mb-2">Child steps for table creation, dictionary elements, script includes, business rules, and approvals.</p>
            <div className="text-[11px] text-slate-500 font-mono">Fields: [plan_ref, order, component_type, action, sys_class_name, approved, after_state_payload]</div>
          </div>

          <div className="bg-[#111827] border border-slate-800 rounded-xl p-4">
            <div className="font-mono font-bold text-cyan-300 text-sm mb-1">x_sn_build_audit_log</div>
            <p className="text-slate-400 mb-2">Cryptographic audit trail capturing before/after metadata snapshots for 1-click rollback.</p>
            <div className="text-[11px] text-slate-500 font-mono">Fields: [timestamp, user, action, target_metadata, sys_class_name, status, details]</div>
          </div>

          <div className="bg-[#111827] border border-slate-800 rounded-xl p-4">
            <div className="font-mono font-bold text-cyan-300 text-sm mb-1">x_sn_build_jira_stories</div>
            <p className="text-slate-400 mb-2">Staging table for Jira Cloud backlog synchronization and acceptance criteria extraction.</p>
            <div className="text-[11px] text-slate-500 font-mono">Fields: [jira_key, summary, description, priority, status, story_points, target_scope]</div>
          </div>

        </div>
      </div>

    </div>
  );
};
