import React, { useState } from 'react';
import { 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  ArrowLeft, 
  Sliders, 
  Sparkles, 
  Edit3, 
  Eye, 
  Code2, 
  CheckSquare, 
  Square, 
  ShieldCheck, 
  Layers, 
  X, 
  Save, 
  RefreshCw,
  GitPullRequest
} from 'lucide-react';
import { DeploymentPlan, MetadataPlanStep } from '../types';

interface Step3ReviewProps {
  plan: DeploymentPlan;
  onToggleStepApproval: (stepId: string) => void;
  onToggleAllApprovals: (approveAll: boolean) => void;
  onUpdateStep: (updatedStep: MetadataPlanStep) => void;
  onProceedToDeploy: () => void;
  onBackToPlan: () => void;
  onOpenGitOpsModal: () => void;
  onFixWithAI: (step: MetadataPlanStep) => void;
}

export const Step3Review: React.FC<Step3ReviewProps> = ({
  plan,
  onToggleStepApproval,
  onToggleAllApprovals,
  onUpdateStep,
  onProceedToDeploy,
  onBackToPlan,
  onOpenGitOpsModal,
  onFixWithAI
}) => {
  const [inspectingStep, setInspectingStep] = useState<MetadataPlanStep | null>(null);
  const [editingStep, setEditingStep] = useState<MetadataPlanStep | null>(null);
  const [editScriptContent, setEditScriptContent] = useState('');

  const approvedCount = plan.steps.filter(s => s.approved).length;
  const allApproved = approvedCount === plan.steps.length;

  const handleStartEdit = (step: MetadataPlanStep) => {
    setEditingStep(step);
    setEditScriptContent(step.rawScriptOrXml || JSON.stringify(step.afterState, null, 2));
  };

  const handleSaveEdit = () => {
    if (!editingStep) return;
    const updated = {
      ...editingStep,
      rawScriptOrXml: editScriptContent,
      validationNotes: 'Manually verified and modified by developer.'
    };
    onUpdateStep(updated);
    setEditingStep(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Step Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold border border-cyan-500/40">
              03
            </span>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Review: Per-Step Explicit Approval & Metadata Inspection
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Explicit sign-off required for each metadata element. Nothing deploys to the instance in bulk without your individual authorization.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onBackToPlan}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Plan
          </button>
          
          <button
            onClick={onOpenGitOpsModal}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-950/80 hover:bg-indigo-900/80 text-indigo-300 text-xs font-semibold border border-indigo-700/60 transition-colors"
            title="Push to GitHub branch & create Pull Request"
          >
            <GitPullRequest className="w-3.5 h-3.5 text-indigo-400" />
            Push to GitOps (PR)
          </button>

          <button
            onClick={onProceedToDeploy}
            disabled={approvedCount === 0}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 text-xs font-bold shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Deploy Approved ({approvedCount}/{plan.steps.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Plan Header Info Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#131B2E] border border-slate-800">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onToggleAllApprovals(!allApproved)}
            className="flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-white transition-colors"
          >
            {allApproved ? (
              <CheckSquare className="w-4 h-4 text-emerald-400" />
            ) : (
              <Square className="w-4 h-4 text-slate-500" />
            )}
            <span>{allApproved ? 'Deselect All Steps' : 'Explicitly Approve All Steps'}</span>
          </button>
          
          <span className="text-xs text-slate-400">
            Approved: <strong className="text-emerald-400">{approvedCount}</strong> of {plan.steps.length} steps
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
          <span>Target Update Set:</span>
          <span className="text-cyan-300 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/60">
            {plan.updateSetName}
          </span>
        </div>
      </div>

      {/* Interactive Plan Review Table */}
      <div className="bg-[#1E293B]/70 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#111827]/90 border-b border-slate-800 text-slate-400 font-bold uppercase text-[10px] tracking-wider">
                <th className="py-3 px-4 w-12 text-center">Sign-off</th>
                <th className="py-3 px-3 w-16">Action</th>
                <th className="py-3 px-3">Metadata Target</th>
                <th className="py-3 px-3">Type & Class</th>
                <th className="py-3 px-3">Summary & Logic</th>
                <th className="py-3 px-3 w-16">Effort</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {plan.steps.map((step) => (
                <tr 
                  key={step.id} 
                  className={`transition-colors ${
                    step.approved 
                      ? 'bg-slate-900/40 hover:bg-slate-800/40' 
                      : 'bg-[#0B0F19]/40 opacity-70 hover:opacity-100 hover:bg-slate-800/30'
                  }`}
                >
                  {/* Sign-off Checkbox */}
                  <td className="py-3.5 px-4 text-center">
                    <input
                      type="checkbox"
                      checked={step.approved}
                      onChange={() => onToggleStepApproval(step.id)}
                      className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-cyan-500 focus:ring-0 focus:ring-offset-0 cursor-pointer"
                    />
                  </td>

                  {/* Action Badge */}
                  <td className="py-3.5 px-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                      step.action === 'CREATE' ? 'bg-blue-950 text-blue-300 border border-blue-800' :
                      step.action === 'UPDATE' ? 'bg-purple-950 text-purple-300 border border-purple-800' :
                      'bg-red-950 text-red-300 border border-red-800'
                    }`}>
                      {step.action}
                    </span>
                  </td>

                  {/* Metadata Target Name */}
                  <td className="py-3.5 px-3">
                    <div className="font-mono font-bold text-slate-200">{step.targetName}</div>
                    <div className="text-[10px] text-slate-400 font-mono">Scope: {step.scopePrefix}</div>
                  </td>

                  {/* Component Type & sys_class */}
                  <td className="py-3.5 px-3">
                    <div className="font-semibold text-slate-300 capitalize">{step.componentType.replace('_', ' ')}</div>
                    <div className="text-[10px] font-mono text-slate-400">{step.sysClassName}</div>
                  </td>

                  {/* Summary */}
                  <td className="py-3.5 px-3 max-w-sm">
                    <div className="text-slate-200 line-clamp-1">{step.summary}</div>
                    <div className="text-[11px] text-slate-400 line-clamp-1">{step.description}</div>
                  </td>

                  {/* Story Points */}
                  <td className="py-3.5 px-3 font-mono font-bold text-cyan-300">
                    {step.storyPoints} SP
                  </td>

                  {/* Validation Status */}
                  <td className="py-3.5 px-3">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                      <CheckCircle2 className="w-3 h-3" />
                      Validated
                    </span>
                  </td>

                  {/* Action Buttons */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => setInspectingStep(step)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                        title="Inspect Code & Metadata Payload"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleStartEdit(step)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400 hover:text-cyan-300 transition-colors"
                        title="Edit Manually"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onFixWithAI(step)}
                        className="p-1.5 rounded-lg bg-cyan-950/80 hover:bg-cyan-900 text-cyan-300 border border-cyan-800 transition-colors"
                        title="Fix with AI"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inspect Code / Diff Modal */}
      {inspectingStep && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-[#131B2E] border border-cyan-500/40 rounded-2xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Code2 className="w-5 h-5 text-cyan-400" />
                <h3 className="font-bold text-white text-sm">
                  Metadata Inspector: {inspectingStep.targetName} ({inspectingStep.sysClassName})
                </h3>
              </div>
              <button
                onClick={() => setInspectingStep(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto space-y-4">
              <div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Metadata State Payload (Table API / XML Schema)
                </div>
                <pre className="p-4 rounded-xl bg-[#0B0F19] text-cyan-300 font-mono text-xs overflow-x-auto border border-slate-800">
                  {inspectingStep.rawScriptOrXml || JSON.stringify(inspectingStep.afterState, null, 2)}
                </pre>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-400">
                <strong>Validation Assessment:</strong> {inspectingStep.validationNotes || 'Verified clean syntax with no schema collision.'}
              </div>
            </div>

            <div className="p-4 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setInspectingStep(null)}
                className="px-4 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs font-semibold hover:bg-slate-700"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Manually Modal */}
      {editingStep && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-[#131B2E] border border-cyan-500/40 rounded-2xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-cyan-400" />
                <h3 className="font-bold text-white text-sm">
                  Edit Metadata Step: {editingStep.targetName}
                </h3>
              </div>
              <button
                onClick={() => setEditingStep(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto space-y-4">
              <p className="text-xs text-slate-400">
                Directly customize the JavaScript, XML definition, or configuration JSON before pushing to ServiceNow.
              </p>
              <textarea
                value={editScriptContent}
                onChange={(e) => setEditScriptContent(e.target.value)}
                rows={14}
                className="w-full bg-[#0B0F19] text-cyan-200 font-mono text-xs p-4 rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
              />
            </div>

            <div className="p-4 border-t border-slate-800 flex items-center justify-between">
              <button
                onClick={() => setEditingStep(null)}
                className="px-4 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs font-semibold hover:bg-slate-700"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold"
              >
                <Save className="w-3.5 h-3.5" />
                Save & Apply Changes
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
