import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw, 
  ArrowLeft, 
  RotateCcw, 
  ExternalLink, 
  ShieldCheck, 
  FileText, 
  Layers, 
  Clock, 
  Check, 
  Sparkles,
  GitBranch,
  Flame
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { DeploymentPlan, MetadataPlanStep } from '../types';

interface Step4DeployProps {
  plan: DeploymentPlan;
  isDeploying: boolean;
  onStartDeployment: () => void;
  onRollback: () => void;
  onModifyPlan: () => void;
  onBackToReview: () => void;
  targetInstance: string;
}

export const Step4Deploy: React.FC<Step4DeployProps> = ({
  plan,
  isDeploying,
  onStartDeployment,
  onRollback,
  onModifyPlan,
  onBackToReview,
  targetInstance
}) => {
  const approvedSteps = plan.steps.filter(s => s.approved);
  const successSteps = approvedSteps.filter(s => s.deploymentState === 'success');
  const isAllSuccess = approvedSteps.length > 0 && successSteps.length === approvedSteps.length;
  const progressPercent = approvedSteps.length > 0 ? Math.round((successSteps.length / approvedSteps.length) * 100) : 0;

  useEffect(() => {
    if (isAllSuccess) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // Safe fallback if confetti isn't supported in iframe
      }
    }
  }, [isAllSuccess]);

  return (
    <div className="space-y-6">
      
      {/* Step Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold border border-cyan-500/40">
              04
            </span>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Deploy: Execution, State Snapshots & Audit Logging
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Automated schema creation via ServiceNow Table API and Update Set generation (<code className="text-cyan-300 font-mono">sys_update_set</code>).
          </p>
        </div>

        <div className="flex items-center gap-3">
          {!isAllSuccess && !isDeploying && (
            <button
              onClick={onBackToReview}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Review
            </button>
          )}

          {!isAllSuccess && (
            <button
              onClick={onStartDeployment}
              disabled={isDeploying || approvedSteps.length === 0}
              className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 disabled:opacity-50 text-slate-950 font-bold text-xs shadow-[0_0_20px_rgba(16,185,129,0.35)] transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              {isDeploying ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                  <span>Deploying to {targetInstance}...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-slate-950" />
                  <span>Execute Deployment ({approvedSteps.length} Steps)</span>
                </>
              )}
            </button>
          )}

          {isAllSuccess && (
            <div className="flex items-center gap-2">
              <button
                onClick={onModifyPlan}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-950 hover:bg-indigo-900 text-indigo-300 text-xs font-semibold border border-indigo-800 transition-colors"
              >
                <Layers className="w-3.5 h-3.5" />
                Differential Change / Update
              </button>
              <button
                onClick={onRollback}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-rose-950/80 hover:bg-rose-900 text-rose-300 text-xs font-semibold border border-rose-800 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                1-Click Rollback
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Deployment Status Hero Banner */}
      <div className={`p-6 rounded-2xl border transition-all ${
        isAllSuccess 
          ? 'bg-gradient-to-br from-emerald-950/40 via-[#131B2E] to-[#0B0F19] border-emerald-500/40 shadow-[0_0_25px_rgba(16,185,129,0.15)]'
          : isDeploying 
          ? 'bg-gradient-to-br from-cyan-950/40 via-[#131B2E] to-[#0B0F19] border-cyan-500/40 shadow-[0_0_25px_rgba(6,182,212,0.15)]'
          : 'bg-[#131B2E] border-slate-800'
      }`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                isAllSuccess 
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' 
                  : isDeploying 
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 animate-pulse'
                  : 'bg-slate-800 text-slate-400 border border-slate-700'
              }`}>
                {isAllSuccess ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    Deployment Complete & Verified
                  </>
                ) : isDeploying ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                    Executing Table API Payloads...
                  </>
                ) : (
                  <>
                    <Clock className="w-3.5 h-3.5" />
                    Ready for Live Deployment
                  </>
                )}
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Instance: {targetInstance}
              </span>
            </div>

            <h3 className="text-lg font-bold text-white">
              {plan.title}
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Active Update Set: <code className="text-cyan-300 font-mono font-semibold">{plan.updateSetName}</code>
            </p>
          </div>

          <div className="flex items-center gap-4 bg-[#0B0F19]/80 px-4 py-3 rounded-xl border border-slate-800 text-xs">
            <div>
              <div className="text-slate-400 text-[10px]">Progress</div>
              <div className="text-xl font-extrabold text-emerald-400 font-mono">{progressPercent}%</div>
            </div>
            <div className="w-px h-8 bg-slate-800" />
            <div>
              <div className="text-slate-400 text-[10px]">Deploys</div>
              <div className="text-xl font-extrabold text-cyan-300 font-mono">{successSteps.length}/{approvedSteps.length}</div>
            </div>
          </div>
        </div>

        {/* Animated Progress Bar */}
        <div className="w-full bg-slate-900 h-2.5 rounded-full mt-4 overflow-hidden border border-slate-800">
          <div 
            className="bg-gradient-to-r from-cyan-500 to-emerald-400 h-full rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Live Per-Step Deployment Execution Log */}
      <div className="bg-[#1E293B]/70 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            Live Metadata Execution Timeline
          </h3>
          <span className="text-xs font-mono text-slate-400">
            {successSteps.length} of {approvedSteps.length} Completed
          </span>
        </div>

        <div className="space-y-3">
          {approvedSteps.map((step) => {
            const isSuccess = step.deploymentState === 'success';
            const isCurrent = step.deploymentState === 'deploying';
            
            return (
              <div
                key={step.id}
                className={`p-4 rounded-xl border transition-all ${
                  isSuccess 
                    ? 'bg-[#111827]/90 border-emerald-500/30' 
                    : isCurrent 
                    ? 'bg-cyan-950/30 border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.2)]' 
                    : 'bg-[#0B0F19]/60 border-slate-800/80 opacity-60'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {/* Status Ring / Icon */}
                    <div className="relative">
                      {isSuccess ? (
                        <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 flex items-center justify-center shadow-[0_0_10px_rgba(16,185,129,0.3)]">
                          <Check className="w-4 h-4 stroke-[3]" />
                        </div>
                      ) : isCurrent ? (
                        <div className="w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500 flex items-center justify-center animate-spin">
                          <RefreshCw className="w-4 h-4" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-slate-800 text-slate-500 border border-slate-700 flex items-center justify-center font-mono text-xs">
                          {step.order}
                        </div>
                      )}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-950 text-blue-300 border border-blue-800">
                          {step.action}
                        </span>
                        <span className="text-xs font-bold text-white font-mono">
                          {step.targetName}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          ({step.sysClassName})
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5">{step.summary}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center">
                    {isSuccess && (
                      <span className="text-[10px] font-mono text-slate-400">
                        ⏱️ {step.executionDurationMs || 140}ms
                      </span>
                    )}
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                      isSuccess 
                        ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30' 
                        : isCurrent 
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500 animate-pulse' 
                        : 'bg-slate-800 text-slate-500 border border-slate-700'
                    }`}>
                      {isSuccess ? 'Deployed to Instance' : isCurrent ? 'Pushing Table API...' : 'Queued'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Instance Post-Deploy Direct Verification Card */}
      {isAllSuccess && (
        <div className="bg-[#131B2E] border border-cyan-500/30 rounded-2xl p-6 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                ServiceNow Instance Verification Ready
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Metadata is committed in scope <code className="text-cyan-300 font-mono">x_sn_build_asset</code>. You can open the live Update Set in ServiceNow Studio or test form layout immediately.
              </p>
            </div>

            <a
              href={`${targetInstance}/sys_update_set.do?sys_id=${plan.updateSetSysId || '9b183ac40f12010098f98d4ec1050ec0'}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-bold border border-cyan-500/30 transition-all hover:scale-[1.02]"
            >
              <span>Open in ServiceNow Studio</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}

    </div>
  );
};
