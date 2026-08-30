import React from 'react';
import { 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  ArrowLeft, 
  Database, 
  Layers, 
  Cpu, 
  GitBranch, 
  FileCode2, 
  ShieldCheck, 
  Zap, 
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { DeploymentPlan } from '../types';

interface Step2PlanProps {
  plan: DeploymentPlan;
  onProceedToReview: () => void;
  onBackToDescribe: () => void;
  onReanalyzeSchema: () => void;
  isAnalyzing: boolean;
}

export const Step2Plan: React.FC<Step2PlanProps> = ({
  plan,
  onProceedToReview,
  onBackToDescribe,
  onReanalyzeSchema,
  isAnalyzing
}) => {
  return (
    <div className="space-y-6">
      
      {/* Step Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold border border-cyan-500/40">
              02
            </span>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Plan: Schema-Aware Planning & Collision Analysis
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            LAYA inspected target instance metadata tables (<code className="text-cyan-300 font-mono">sys_db_object</code>, <code className="text-cyan-300 font-mono">sys_dictionary</code>, <code className="text-cyan-300 font-mono">sys_script</code>) to ensure clean scoped dependency ordering.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onBackToDescribe}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Adjust Prompt
          </button>
          <button
            onClick={onProceedToReview}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 text-xs font-bold shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Proceed to Step 03: Review</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Plan Header Card */}
      <div className="bg-[#131B2E] border border-cyan-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-950 text-cyan-300 border border-cyan-800">
                Plan ID: {plan.id}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-950 text-indigo-300 border border-indigo-800">
                Scope: {plan.scope}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800">
                {plan.steps.length} Ordered Steps
              </span>
            </div>
            <h3 className="text-lg font-bold text-white">{plan.title}</h3>
            <p className="text-xs text-slate-400 mt-1">
              Target Update Set: <code className="text-slate-200 font-mono font-semibold">{plan.updateSetName}</code>
            </p>
          </div>

          <div className="flex items-center gap-4 bg-[#0B0F19]/80 px-4 py-3 rounded-xl border border-slate-800 text-xs">
            <div>
              <div className="text-slate-400 text-[10px]">Estimated Effort</div>
              <div className="text-lg font-extrabold text-cyan-300 font-mono">{plan.totalStoryPoints} SP</div>
            </div>
            <div className="w-px h-8 bg-slate-800" />
            <div>
              <div className="text-slate-400 text-[10px]">Prompt Cache Hit</div>
              <div className="text-lg font-extrabold text-emerald-400 font-mono">{(plan.cacheHitRatio * 100).toFixed(1)}%</div>
            </div>
            <div className="w-px h-8 bg-slate-800" />
            <button
              onClick={onReanalyzeSchema}
              disabled={isAnalyzing}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
              title="Re-run Schema Analyzer"
            >
              <RefreshCw className={`w-4 h-4 ${isAnalyzing ? 'animate-spin text-cyan-400' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Deep Schema Analysis Diagnostics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        <div className="bg-[#1E293B]/70 border border-slate-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold text-slate-200">Table & Prefix Integrity</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Confirmed scope prefix <code className="text-cyan-300 font-mono">x_sn_build_asset</code> on all proposed objects. Superclass <code className="text-slate-300 font-mono">task</code> validated with no dictionary collisions.
          </p>
        </div>

        <div className="bg-[#1E293B]/70 border border-slate-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold text-slate-200">Foreign Key References</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Reference field <code className="text-cyan-300 font-mono">hardware_asset</code> points to active table <code className="text-slate-300 font-mono">alm_hardware</code> with active read ACL validation.
          </p>
        </div>

        <div className="bg-[#1E293B]/70 border border-slate-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold text-slate-200">Topological Dependency Ordering</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Ordered sequence: Table creation → Field definitions → Script Includes → Business Rules → UI Policies → Flow Designer flows.
          </p>
        </div>

      </div>

      {/* Ordered Step Sequence Execution Timeline Preview */}
      <div className="bg-[#131B2E]/90 border border-slate-800 rounded-2xl p-6">
        <h3 className="text-sm font-bold text-slate-200 mb-4 flex items-center gap-2">
          <Layers className="w-4 h-4 text-cyan-400" />
          Planned Metadata Changeset Sequence ({plan.steps.length} Steps)
        </h3>

        <div className="space-y-3">
          {plan.steps.map((step, idx) => (
            <div
              key={step.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-[#0B0F19]/80 border border-slate-800/80 hover:border-slate-700 transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-slate-800 font-mono text-xs font-bold text-slate-300 border border-slate-700">
                  {step.order < 10 ? `0${step.order}` : step.order}
                </span>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-950 text-blue-300 border border-blue-800">
                      {step.action}
                    </span>
                    <span className="text-xs font-bold text-slate-200 font-mono">
                      {step.targetName}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">
                      ({step.sysClassName})
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">{step.summary}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-center">
                <span className="text-[11px] font-mono text-cyan-300 font-semibold">
                  {step.storyPoints} SP
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  <CheckCircle2 className="w-3 h-3" />
                  Validated
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
