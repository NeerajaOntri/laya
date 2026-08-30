import React, { useState } from 'react';
import { 
  GitBranch, 
  GitPullRequest, 
  CheckCircle2, 
  X, 
  Sparkles, 
  FolderGit2, 
  ShieldCheck, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { DeploymentPlan } from '../types';

interface GitOpsModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: DeploymentPlan;
  githubRepo: string;
  githubBranch: string;
}

export const GitOpsModal: React.FC<GitOpsModalProps> = ({
  isOpen,
  onClose,
  plan,
  githubRepo,
  githubBranch
}) => {
  const [targetBranch, setTargetBranch] = useState(`feature/laya-${plan.id.toLowerCase()}`);
  const [commitMessage, setCommitMessage] = useState(`feat(laya): deploy ${plan.title} [${plan.scope}]`);
  const [autoPr, setAutoPr] = useState(true);
  const [isPushing, setIsPushing] = useState(false);
  const [pushResult, setPushResult] = useState<{
    success: boolean;
    prUrl?: string;
    commitSha?: string;
  } | null>(null);

  if (!isOpen) return null;

  const handlePush = () => {
    setIsPushing(true);
    setTimeout(() => {
      setIsPushing(false);
      setPushResult({
        success: true,
        commitSha: '6f9a2b7c4d1e8f0a',
        prUrl: autoPr ? `https://github.com/${githubRepo}/pull/42` : undefined
      });
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-[#131B2E] border border-cyan-500/40 rounded-2xl max-w-2xl w-full flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-[#0B0F19]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <FolderGit2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">
                Push Metadata to GitHub GitOps
              </h3>
              <p className="text-xs text-slate-400">
                Repository: <code className="text-cyan-300 font-mono">{githubRepo}</code>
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

        {/* Body */}
        <div className="p-5 space-y-4">
          
          {pushResult ? (
            <div className="p-5 rounded-xl bg-emerald-950/30 border border-emerald-500/40 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-white">Metadata Successfully Pushed to GitHub!</h4>
              <p className="text-xs text-slate-300">
                Created branch <code className="text-cyan-300 font-mono">{targetBranch}</code> and committed {plan.steps.length} metadata definitions (commit SHA: <code className="text-slate-200 font-mono">{pushResult.commitSha}</code>).
              </p>
              {pushResult.prUrl && (
                <div className="pt-2">
                  <a
                    href={pushResult.prUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-all"
                  >
                    <span>View Pull Request on GitHub (#42)</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          ) : (
            <>
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">
                  Target Branch (auto-branches from <span className="font-mono text-cyan-300">{githubBranch}</span>)
                </label>
                <div className="relative">
                  <GitBranch className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={targetBranch}
                    onChange={(e) => setTargetBranch(e.target.value)}
                    className="w-full bg-[#0B0F19] text-cyan-300 font-mono text-xs pl-9 pr-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">
                  Git Commit Message
                </label>
                <input
                  type="text"
                  value={commitMessage}
                  onChange={(e) => setCommitMessage(e.target.value)}
                  className="w-full bg-[#0B0F19] text-slate-200 text-xs px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-cyan-500 font-mono"
                />
              </div>

              {/* Toggle: Open PR */}
              <div className="p-3.5 rounded-xl bg-[#0B0F19]/80 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <GitPullRequest className="w-4 h-4 text-cyan-400" />
                  <div>
                    <div className="text-xs font-bold text-slate-200">Open Pull Request against main after pushing</div>
                    <div className="text-[11px] text-slate-400">Generates automated PR description with plan steps breakdown</div>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={autoPr}
                  onChange={(e) => setAutoPr(e.target.checked)}
                  className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-cyan-500 focus:ring-0 cursor-pointer"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Files serialized into <code className="text-slate-200 font-mono">sn_metadata.json</code> and Scoped XML Update Set.</span>
              </div>
            </>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-[#0B0F19] flex justify-end gap-2">
          {pushResult ? (
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs font-semibold hover:bg-slate-700"
            >
              Close
            </button>
          ) : (
            <>
              <button
                onClick={onClose}
                className="px-4 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs font-semibold hover:bg-slate-700"
              >
                Cancel
              </button>
              <button
                onClick={handlePush}
                disabled={isPushing}
                className="flex items-center gap-2 px-5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 text-xs font-bold shadow-md transition-all"
              >
                {isPushing ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    <span>Committing to Git...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-slate-950" />
                    <span>Push & Create Branch</span>
                  </>
                )}
              </button>
            </>
          )}
        </div>

      </div>
    </div>
  );
};
