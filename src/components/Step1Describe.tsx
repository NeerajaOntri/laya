import React, { useState } from 'react';
import { 
  Sparkles, 
  UploadCloud, 
  FileText, 
  ArrowRight, 
  CheckCircle2, 
  Cpu, 
  Layers, 
  Terminal, 
  BookOpen,
  ChevronRight,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { SAMPLE_BRDS } from '../data/mockServiceNow';
import { SampleBRD } from '../types';

interface Step1DescribeProps {
  promptText: string;
  setPromptText: (text: string) => void;
  selectedBrd: SampleBRD | null;
  setSelectedBrd: (brd: SampleBRD | null) => void;
  onGeneratePlan: () => void;
  isGenerating: boolean;
  targetScope: string;
  setTargetScope: (scope: string) => void;
  aiProvider: string;
  promptCaching: boolean;
}

export const Step1Describe: React.FC<Step1DescribeProps> = ({
  promptText,
  setPromptText,
  selectedBrd,
  setSelectedBrd,
  onGeneratePlan,
  isGenerating,
  targetScope,
  setTargetScope,
  aiProvider,
  promptCaching
}) => {
  const [dragOver, setDragOver] = useState(false);

  const handleSelectBrd = (brd: SampleBRD) => {
    setSelectedBrd(brd);
    setPromptText(brd.rawText);
    setTargetScope(brd.targetScope);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        setPromptText(content);
        setSelectedBrd({
          id: 'custom-upload',
          title: file.name.replace(/\.[^/.]+$/, ''),
          badge: 'Custom BRD',
          targetScope: targetScope || 'x_sn_build_custom',
          description: `Custom uploaded document: ${file.name} (${Math.round(file.size / 1024)} KB)`,
          complexity: 'Enterprise',
          estimatedStoryPoints: 10,
          rawText: content
        });
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Step Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold border border-cyan-500/40">
              01
            </span>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Describe: Conversational Intake & Requirement Parsing
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Provide natural language requirements or upload a ServiceNow BRD. LAYA will run schema-aware dependency checks.
          </p>
        </div>

        {/* AI & Caching Indicator */}
        <div className="flex items-center gap-2 bg-[#131B2E] px-3 py-1.5 rounded-xl border border-slate-800 text-xs">
          <Cpu className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-slate-300">{aiProvider}</span>
          {promptCaching && (
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300 text-[10px] font-semibold border border-emerald-500/30">
              ⚡ Prompt Caching
            </span>
          )}
        </div>
      </div>

      {/* Preset Enterprise ServiceNow BRD Templates */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
            Pre-loaded Enterprise ServiceNow BRDs
          </span>
          <span className="text-[11px] text-slate-500">Click to instantly load specification</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {SAMPLE_BRDS.map((brd) => {
            const isSelected = selectedBrd?.id === brd.id;
            return (
              <div
                key={brd.id}
                onClick={() => handleSelectBrd(brd)}
                className={`cursor-pointer rounded-xl p-4 border transition-all ${
                  isSelected
                    ? 'bg-[#1E293B] border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.15)] ring-1 ring-cyan-500/50'
                    : 'bg-[#131B2E]/60 border-slate-800 hover:border-slate-700 hover:bg-[#1E293B]/50'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800/60">
                    {brd.badge}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">~{brd.estimatedStoryPoints} SP</span>
                </div>
                <h4 className="text-xs font-bold text-slate-200 line-clamp-1">{brd.title}</h4>
                <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{brd.description}</p>
                <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono mt-3 pt-2 border-t border-slate-800/80">
                  <span>Scope: {brd.targetScope}</span>
                  <span className="text-cyan-400 font-semibold flex items-center">
                    Load <ChevronRight className="w-3 h-3 ml-0.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Intake Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Input Text & Scope */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-[#131B2E]/90 border border-slate-800 rounded-2xl p-5 shadow-lg">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
              <label className="text-xs font-bold text-slate-300 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyan-400" />
                Natural Language Requirement / BRD Specification
              </label>
              
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-medium">Target Scope:</span>
                <input
                  type="text"
                  value={targetScope}
                  onChange={(e) => setTargetScope(e.target.value)}
                  className="bg-slate-900 border border-slate-700 text-cyan-300 font-mono text-xs px-2.5 py-1 rounded-lg focus:outline-none focus:border-cyan-500 w-44"
                  placeholder="x_sn_build_asset"
                />
              </div>
            </div>

            <textarea
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              rows={10}
              placeholder="Describe your ServiceNow requirement here in plain English, e.g.:&#10;1. Create custom table x_sn_build_asset_return extending task&#10;2. Add reference to alm_hardware and choice field for return_reason&#10;3. Add business rule to prevent closing ticket when inspection is pending&#10;4. Create Flow Designer flow for manager approval and FedEx return label dispatch..."
              className="w-full bg-[#0B0F19] text-slate-200 font-mono text-xs p-4 rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all resize-y"
            />

            {/* Bottom Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-4 pt-3 border-t border-slate-800/80">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Zero Data Egress: Only metadata schema analyzed</span>
              </div>

              <button
                onClick={onGeneratePlan}
                disabled={isGenerating || !promptText.trim()}
                className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-bold text-xs shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                {isGenerating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    <span>Analyzing Schema & Generating Plan...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-slate-950" />
                    <span>Generate Schema-Aware Plan</span>
                    <ArrowRight className="w-4 h-4 text-slate-950" />
                  </>
                )}
              </button>
            </div>

          </div>
        </div>

        {/* Right: Drag & Drop File Upload & Schema Bounds */}
        <div className="space-y-4">
          
          {/* File Upload Drop Zone */}
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              const file = e.dataTransfer.files[0];
              if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                  setPromptText(event.target?.result as string);
                };
                reader.readAsText(file);
              }
            }}
            className={`relative rounded-2xl border-2 border-dashed p-6 text-center transition-all ${
              dragOver
                ? 'border-cyan-400 bg-cyan-950/20'
                : 'border-slate-800 bg-[#131B2E]/60 hover:border-slate-700'
            }`}
          >
            <input
              type="file"
              accept=".txt,.md,.json,.pdf,.docx"
              onChange={handleFileUpload}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
            />
            <div className="flex flex-col items-center justify-center pointer-events-none">
              <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-3">
                <UploadCloud className="w-6 h-6" />
              </div>
              <p className="text-xs font-bold text-slate-200">Drop BRD document here</p>
              <p className="text-[11px] text-slate-400 mt-1">Accepts Markdown, Text, or JSON specifications</p>
              <span className="mt-3 px-3 py-1 text-[10px] font-semibold rounded-lg bg-slate-800 text-slate-300 border border-slate-700">
                Browse Files
              </span>
            </div>
          </div>

          {/* Scoped Boundaries Check Card */}
          <div className="bg-[#131B2E]/70 border border-slate-800 rounded-2xl p-4">
            <h3 className="text-xs font-bold text-slate-300 flex items-center gap-1.5 mb-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              Scoped Application Guardrails
            </h3>
            <ul className="space-y-2 text-[11px] text-slate-400">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Strict prefix enforcement: <code className="text-cyan-300 font-mono">{targetScope}_*</code></span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Cross-scope access automatically configured via RCA rules</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Automatic Update Set isolation in <code className="text-slate-300 font-mono">sys_update_set</code></span>
              </li>
            </ul>
          </div>

        </div>

      </div>

    </div>
  );
};
