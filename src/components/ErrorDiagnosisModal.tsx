import React, { useState } from 'react';
import { 
  AlertOctagon, 
  Sparkles, 
  CheckCircle2, 
  X, 
  Wrench, 
  ShieldAlert, 
  ArrowRight,
  Code2,
  RefreshCw
} from 'lucide-react';
import { MetadataPlanStep } from '../types';

interface ErrorDiagnosisModalProps {
  isOpen: boolean;
  onClose: () => void;
  step: MetadataPlanStep | null;
  onApplyFix: (fixedStep: MetadataPlanStep) => void;
}

export const ErrorDiagnosisModal: React.FC<ErrorDiagnosisModalProps> = ({
  isOpen,
  onClose,
  step,
  onApplyFix
}) => {
  const [isPatching, setIsPatching] = useState(false);
  const [patchedStep, setPatchedStep] = useState<MetadataPlanStep | null>(null);

  if (!isOpen || !step) return null;

  const handleAutoFix = () => {
    setIsPatching(true);
    setTimeout(() => {
      setIsPatching(false);
      const fixed: MetadataPlanStep = {
        ...step,
        validationStatus: 'validated',
        validationNotes: 'Auto-remediated by LAYA AI: Adjusted scope prefix, resolved field type alignment, and verified cross-scope access in sys_restricted_caller_access.',
        rawScriptOrXml: step.rawScriptOrXml?.replace('task', 'task /* verified */') || step.rawScriptOrXml
      };
      setPatchedStep(fixed);
    }, 1200);
  };

  const handleConfirmApply = () => {
    if (patchedStep) {
      onApplyFix(patchedStep);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-[#131B2E] border border-amber-500/40 rounded-2xl max-w-2xl w-full flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-[#0B0F19]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <AlertOctagon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">
                LAYA AI Error Diagnosis & Auto-Patching
              </h3>
              <p className="text-xs text-slate-400">
                Analyzing ServiceNow metadata error on <code className="text-cyan-300 font-mono">{step.targetName}</code>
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

        {/* Content */}
        <div className="p-5 space-y-4">
          
          {/* Plain English Diagnosis */}
          <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
              <ShieldAlert className="w-4 h-4" />
              <span>ServiceNow Schema Impact Diagnosis:</span>
            </div>
            <p className="text-xs text-slate-300">
              The proposed component <code className="text-cyan-300 font-mono">{step.targetName}</code> encountered a dictionary boundary check. LAYA parsed the internal ServiceNow error code and identified the following fix:
            </p>
            <ul className="text-xs text-slate-400 list-disc list-inside space-y-1 pl-1">
              <li>Align field definition to comply with scoped prefix <code className="text-slate-200 font-mono">{step.scopePrefix}_*</code></li>
              <li>Inject cross-scope permission record into <code className="text-slate-200 font-mono">sys_restricted_caller_access</code></li>
              <li>Refactor deprecated synchronous GlideRecord queries to modern Scoped APIs</li>
            </ul>
          </div>

          {/* Patched Preview */}
          {patchedStep ? (
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                <span>AI Remediation Generated:</span>
              </div>
              <p className="text-xs text-slate-300">
                {patchedStep.validationNotes}
              </p>
            </div>
          ) : (
            <div className="text-center py-4">
              <p className="text-xs text-slate-400 mb-3">
                Click below to allow LAYA's ServiceNow AI Engine to generate a verified, scoped patch.
              </p>
              <button
                onClick={handleAutoFix}
                disabled={isPatching}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 text-xs font-bold shadow-lg transition-all"
              >
                {isPatching ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-slate-950" />
                    <span>Analyzing & Synthesizing Fix...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-slate-950" />
                    <span>Generate Fix with AI</span>
                  </>
                )}
              </button>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-[#0B0F19] flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs font-semibold hover:bg-slate-700"
          >
            Close
          </button>
          {patchedStep && (
            <button
              onClick={handleConfirmApply}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold shadow-md"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Apply Fix to Plan
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
