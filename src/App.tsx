import React, { useState } from 'react';
import { 
  Header 
} from './components/Header';
import { 
  DashboardTelemetry 
} from './components/DashboardTelemetry';
import { 
  Step1Describe 
} from './components/Step1Describe';
import { 
  Step2Plan 
} from './components/Step2Plan';
import { 
  Step3Review 
} from './components/Step3Review';
import { 
  Step4Deploy 
} from './components/Step4Deploy';
import { 
  JiraBacklogSync 
} from './components/JiraBacklogSync';
import { 
  ArchitectureDocs 
} from './components/ArchitectureDocs';
import { 
  ConnectionsModal 
} from './components/ConnectionsModal';
import { 
  GitOpsModal 
} from './components/GitOpsModal';
import { 
  ErrorDiagnosisModal 
} from './components/ErrorDiagnosisModal';

import { 
  INITIAL_CONNECTION_SETTINGS, 
  INITIAL_TELEMETRY, 
  INITIAL_PLAN, 
  MOCK_JIRA_STORIES, 
  MOCK_AUDIT_LOGS,
  SAMPLE_BRDS 
} from './data/mockServiceNow';

import { 
  Environment, 
  DeploymentMode, 
  UserRole, 
  DeploymentPlan, 
  MetadataPlanStep, 
  JiraStory,
  SampleBRD,
  AuditLogEntry
} from './types';

import { 
  Layers, 
  CheckCircle2, 
  Cpu, 
  ShieldCheck, 
  Server, 
  Terminal, 
  GitBranch, 
  Sparkles,
  Info
} from 'lucide-react';

export default function App() {
  // Navigation & Mode States
  const [activeNavTab, setActiveNavTab] = useState<'telemetry' | 'lifecycle' | 'jira' | 'architecture' | 'connections'>('telemetry');
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [environment, setEnvironment] = useState<Environment>('dev');
  const [deploymentMode, setDeploymentMode] = useState<DeploymentMode>('saas');
  const [userRole] = useState<UserRole>('x_sn_build_admin');
  
  // Connection Settings & Telemetry
  const [connectionSettings, setConnectionSettings] = useState(INITIAL_CONNECTION_SETTINGS);
  const [telemetry, setTelemetry] = useState(INITIAL_TELEMETRY);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(MOCK_AUDIT_LOGS);
  const [jiraStories, setJiraStories] = useState<JiraStory[]>(MOCK_JIRA_STORIES);

  // 4-Step Lifecycle Plan State
  const [promptText, setPromptText] = useState(SAMPLE_BRDS[0].rawText);
  const [selectedBrd, setSelectedBrd] = useState<SampleBRD | null>(SAMPLE_BRDS[0]);
  const [targetScope, setTargetScope] = useState('x_sn_build_asset');
  const [activePlan, setActivePlan] = useState<DeploymentPlan>(INITIAL_PLAN);
  
  // Loading & Modal States
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);
  const [isAnalyzingSchema, setIsAnalyzingSchema] = useState(false);
  const [isDeploying, setIsDeploying] = useState(false);
  const [isTestingConnection, setIsTestingConnection] = useState(false);
  const [isSyncingJira, setIsSyncingJira] = useState(false);
  
  const [isConnectionsOpen, setIsConnectionsOpen] = useState(false);
  const [isGitOpsOpen, setIsGitOpsOpen] = useState(false);
  const [diagnosisStep, setDiagnosisStep] = useState<MetadataPlanStep | null>(null);

  // Handlers for Step 01: Generate Plan
  const handleGeneratePlan = () => {
    setIsGeneratingPlan(true);
    setTimeout(() => {
      setIsGeneratingPlan(false);
      // Construct dynamic plan from promptText
      const newPlan: DeploymentPlan = {
        ...INITIAL_PLAN,
        id: `PLAN-SN-${Math.floor(1000 + Math.random() * 9000)}`,
        title: selectedBrd ? selectedBrd.title : 'Custom Scoped Requirement Plan',
        scope: targetScope || 'x_sn_build_custom',
        updateSetName: `LAYA - ${selectedBrd?.badge || 'Scoped Build'} [${new Date().toISOString().split('T')[0]}]`,
        createdTime: new Date().toUTCString(),
        updatedTime: new Date().toUTCString(),
        status: 'ready_for_review'
      };
      setActivePlan(newPlan);
      setCurrentStep(2);
    }, 1400);
  };

  // Handlers for Step 02: Schema Re-analysis
  const handleReanalyzeSchema = () => {
    setIsAnalyzingSchema(true);
    setTimeout(() => {
      setIsAnalyzingSchema(false);
    }, 1000);
  };

  // Handlers for Step 03: Approvals and Edits
  const handleToggleStepApproval = (stepId: string) => {
    setActivePlan(prev => ({
      ...prev,
      steps: prev.steps.map(s => s.id === stepId ? { ...s, approved: !s.approved } : s)
    }));
  };

  const handleToggleAllApprovals = (approveAll: boolean) => {
    setActivePlan(prev => ({
      ...prev,
      steps: prev.steps.map(s => ({ ...s, approved: approveAll }))
    }));
  };

  const handleUpdateStep = (updatedStep: MetadataPlanStep) => {
    setActivePlan(prev => ({
      ...prev,
      steps: prev.steps.map(s => s.id === updatedStep.id ? updatedStep : s)
    }));
  };

  // Handlers for Step 04: Deploy Execution
  const handleStartDeployment = () => {
    setIsDeploying(true);
    const approved = activePlan.steps.filter(s => s.approved);
    
    // Simulate step by step deployment
    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < approved.length) {
        const stepToDeploy = approved[currentIdx];
        setActivePlan(prev => ({
          ...prev,
          steps: prev.steps.map(s => s.id === stepToDeploy.id ? { 
            ...s, 
            deploymentState: 'success', 
            executionDurationMs: Math.floor(90 + Math.random() * 80),
            deploymentTimestamp: new Date().toUTCString()
          } : s)
        }));
        currentIdx++;
      } else {
        clearInterval(interval);
        setIsDeploying(false);
        setActivePlan(prev => ({ ...prev, status: 'deployed' }));

        // Append to audit log
        const newLog: AuditLogEntry = {
          id: `log-${Date.now()}`,
          timestamp: new Date().toUTCString(),
          user: 'admin (sarah.chen)',
          action: 'CREATE',
          targetMetadata: activePlan.scope,
          sysClassName: 'sys_scope_metadata',
          updateSet: activePlan.updateSetName,
          instance: connectionSettings.instanceUrl.replace('https://', ''),
          status: 'SUCCESS',
          details: `Deployed ${approved.length} approved metadata components into Update Set.`
        };
        setAuditLogs(prev => [newLog, ...prev]);

        // Increment telemetry counts
        setTelemetry(prev => ({
          ...prev,
          activeCustomTables: prev.activeCustomTables + 1,
          activeFlows: prev.activeFlows + 1,
          activeScriptIncludes: prev.activeScriptIncludes + 1,
          apiQuotaUsed: prev.apiQuotaUsed + 120
        }));
      }
    }, 450);
  };

  // 1-Click Rollback Handler
  const handleRollback = () => {
    setActivePlan(prev => ({
      ...prev,
      status: 'rolled_back',
      steps: prev.steps.map(s => ({
        ...s,
        deploymentState: 'rolled_back'
      }))
    }));

    const rollbackLog: AuditLogEntry = {
      id: `log-rb-${Date.now()}`,
      timestamp: new Date().toUTCString(),
      user: 'admin (sarah.chen)',
      action: 'DELETE',
      targetMetadata: activePlan.scope,
      sysClassName: 'sys_update_set_rollback',
      updateSet: activePlan.updateSetName,
      instance: connectionSettings.instanceUrl.replace('https://', ''),
      status: 'ROLLED_BACK',
      details: '1-Click Rollback executed: Reverted all metadata components to previous snapshot.'
    };
    setAuditLogs(prev => [rollbackLog, ...prev]);
  };

  // Jira "Build with LAYA" handler
  const handleBuildJiraStory = (story: JiraStory) => {
    setPromptText(`JIRA STORY: ${story.key} - ${story.summary}\n\nDESCRIPTION:\n${story.description}\n\nACCEPTANCE CRITERIA:\n${story.acceptanceCriteria.map(c => `- ${c}`).join('\n')}`);
    setTargetScope(story.targetScope);
    setSelectedBrd({
      id: story.id,
      title: `${story.key}: ${story.summary}`,
      badge: 'Jira Backlog Item',
      targetScope: story.targetScope,
      description: story.description,
      complexity: 'Enterprise',
      estimatedStoryPoints: story.storyPoints,
      rawText: story.description
    });
    setActiveNavTab('lifecycle');
    setCurrentStep(1);
  };

  // Refresh handlers
  const handleRefreshTelemetry = () => {
    setTelemetry(prev => ({
      ...prev,
      healthScore: Math.min(100, prev.healthScore + 1),
      latencyMs: Math.floor(35 + Math.random() * 15)
    }));
  };

  const handleRefreshJira = () => {
    setIsSyncingJira(true);
    setTimeout(() => {
      setIsSyncingJira(false);
    }, 1200);
  };

  const handleTestConnection = () => {
    setIsTestingConnection(true);
    setTimeout(() => {
      setIsTestingConnection(false);
      setConnectionSettings(prev => ({ ...prev, connected: true, lastPingMs: Math.floor(30 + Math.random() * 20) }));
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 flex flex-col font-sans">
      
      {/* Top Application Header with LAYA branding */}
      <Header
        activeTab={activeNavTab}
        setActiveTab={setActiveNavTab}
        environment={environment}
        setEnvironment={setEnvironment}
        deploymentMode={deploymentMode}
        setDeploymentMode={setDeploymentMode}
        userRole={userRole}
        currentScope={targetScope}
        isConnected={connectionSettings.connected}
        latencyMs={connectionSettings.lastPingMs}
        openConnectionsModal={() => setIsConnectionsOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-6 space-y-6">
        
        {/* Dual Deployment Mode Architectural Notice Banner */}
        {deploymentMode === 'self-hosted' ? (
          <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-2xl p-4 flex items-start gap-3 text-xs shadow-lg">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="font-bold text-emerald-300">
                Self-Hosted Single-Container Mode Active (Zero Egress Architecture)
              </div>
              <p className="text-slate-300 text-[11px] mt-0.5">
                Running inside container environment on AWS ECS / Azure Container Apps with persistent encrypted SQLite volume. All metadata evaluation executes 100% within your private firewall.
              </p>
            </div>
            <span className="font-mono text-[10px] bg-emerald-950 px-2 py-0.5 rounded text-emerald-400 border border-emerald-800 shrink-0">
              LAYA_DEPLOYMENT_MODE=self-hosted
            </span>
          </div>
        ) : (
          <div className="bg-indigo-950/20 border border-indigo-500/30 rounded-2xl p-3.5 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-indigo-300">
              <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>
                <strong>SaaS Multi-Tenant Cloud Mode:</strong> Secure tenant isolation with row-level <code className="text-cyan-300 font-mono">tenant_id</code> isolation and auto-scaled prompt caching.
              </span>
            </div>
            <span className="font-mono text-[10px] bg-indigo-950 px-2 py-0.5 rounded text-indigo-300 border border-indigo-800 shrink-0 hidden sm:inline-block">
              LAYA_DEPLOYMENT_MODE=saas
            </span>
          </div>
        )}

        {/* TAB 1: Instance Telemetry Dashboard */}
        {activeNavTab === 'telemetry' && (
          <DashboardTelemetry
            telemetry={telemetry}
            auditLogs={auditLogs}
            onStartNewPlan={() => {
              setActiveNavTab('lifecycle');
              setCurrentStep(1);
            }}
            onRefreshTelemetry={handleRefreshTelemetry}
          />
        )}

        {/* TAB 2: 4-Step Requirement-to-Deployment Lifecycle Workbench */}
        {activeNavTab === 'lifecycle' && (
          <div className="space-y-6">
            
            {/* 4-Step Visual Progress Stepper */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              
              {/* Step 1 Pill */}
              <button
                onClick={() => setCurrentStep(1)}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  currentStep === 1
                    ? 'bg-cyan-500/10 border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.15)] ring-1 ring-cyan-500/40'
                    : currentStep > 1
                    ? 'bg-[#131B2E] border-slate-700 text-slate-300 hover:border-slate-600'
                    : 'bg-[#131B2E]/50 border-slate-800 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-mono font-bold text-cyan-400">Step 01</span>
                  {currentStep > 1 && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                </div>
                <div className="text-xs font-bold text-white">Describe</div>
                <div className="text-[10px] text-slate-400 truncate">Conversational Intake & BRD</div>
              </button>

              {/* Step 2 Pill */}
              <button
                onClick={() => setCurrentStep(2)}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  currentStep === 2
                    ? 'bg-cyan-500/10 border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.15)] ring-1 ring-cyan-500/40'
                    : currentStep > 2
                    ? 'bg-[#131B2E] border-slate-700 text-slate-300 hover:border-slate-600'
                    : 'bg-[#131B2E]/50 border-slate-800 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-mono font-bold text-cyan-400">Step 02</span>
                  {currentStep > 2 && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                </div>
                <div className="text-xs font-bold text-white">Plan</div>
                <div className="text-[10px] text-slate-400 truncate">Schema-Aware Engine</div>
              </button>

              {/* Step 3 Pill */}
              <button
                onClick={() => setCurrentStep(3)}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  currentStep === 3
                    ? 'bg-cyan-500/10 border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.15)] ring-1 ring-cyan-500/40'
                    : currentStep > 3
                    ? 'bg-[#131B2E] border-slate-700 text-slate-300 hover:border-slate-600'
                    : 'bg-[#131B2E]/50 border-slate-800 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-mono font-bold text-cyan-400">Step 03</span>
                  {currentStep > 3 && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                </div>
                <div className="text-xs font-bold text-white">Review</div>
                <div className="text-[10px] text-slate-400 truncate">Per-Step Explicit Approval</div>
              </button>

              {/* Step 4 Pill */}
              <button
                onClick={() => setCurrentStep(4)}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  currentStep === 4
                    ? 'bg-cyan-500/10 border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.15)] ring-1 ring-cyan-500/40'
                    : activePlan.status === 'deployed'
                    ? 'bg-emerald-950/40 border-emerald-500/60 text-emerald-300'
                    : 'bg-[#131B2E]/50 border-slate-800 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-mono font-bold text-cyan-400">Step 04</span>
                  {activePlan.status === 'deployed' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                </div>
                <div className="text-xs font-bold text-white">Deploy</div>
                <div className="text-[10px] text-slate-400 truncate">Table API & Audit Logs</div>
              </button>

            </div>

            {/* Step Content Router */}
            {currentStep === 1 && (
              <Step1Describe
                promptText={promptText}
                setPromptText={setPromptText}
                selectedBrd={selectedBrd}
                setSelectedBrd={setSelectedBrd}
                onGeneratePlan={handleGeneratePlan}
                isGenerating={isGeneratingPlan}
                targetScope={targetScope}
                setTargetScope={setTargetScope}
                aiProvider={connectionSettings.aiProvider}
                promptCaching={connectionSettings.promptCachingEnabled}
              />
            )}

            {currentStep === 2 && (
              <Step2Plan
                plan={activePlan}
                onProceedToReview={() => setCurrentStep(3)}
                onBackToDescribe={() => setCurrentStep(1)}
                onReanalyzeSchema={handleReanalyzeSchema}
                isAnalyzing={isAnalyzingSchema}
              />
            )}

            {currentStep === 3 && (
              <Step3Review
                plan={activePlan}
                onToggleStepApproval={handleToggleStepApproval}
                onToggleAllApprovals={handleToggleAllApprovals}
                onUpdateStep={handleUpdateStep}
                onProceedToDeploy={() => setCurrentStep(4)}
                onBackToPlan={() => setCurrentStep(2)}
                onOpenGitOpsModal={() => setIsGitOpsOpen(true)}
                onFixWithAI={(step) => setDiagnosisStep(step)}
              />
            )}

            {currentStep === 4 && (
              <Step4Deploy
                plan={activePlan}
                isDeploying={isDeploying}
                onStartDeployment={handleStartDeployment}
                onRollback={handleRollback}
                onModifyPlan={() => setCurrentStep(3)}
                onBackToReview={() => setCurrentStep(3)}
                targetInstance={connectionSettings.instanceUrl}
              />
            )}

          </div>
        )}

        {/* TAB 3: Jira Backlog Synchronization */}
        {activeNavTab === 'jira' && (
          <JiraBacklogSync
            stories={jiraStories}
            onBuildStory={handleBuildJiraStory}
            onRefreshJira={handleRefreshJira}
            isSyncing={isSyncingJira}
            jiraUrl={connectionSettings.jiraUrl}
            projectKey={connectionSettings.jiraProjectKey}
          />
        )}

        {/* TAB 4: Architecture Blueprint & Script Includes */}
        {activeNavTab === 'architecture' && (
          <ArchitectureDocs />
        )}

      </main>

      {/* Popups & Modals */}
      <ConnectionsModal
        isOpen={isConnectionsOpen}
        onClose={() => setIsConnectionsOpen(false)}
        settings={connectionSettings}
        onSaveSettings={(newSettings) => setConnectionSettings(newSettings)}
        onTestConnection={handleTestConnection}
        isTesting={isTestingConnection}
      />

      <GitOpsModal
        isOpen={isGitOpsOpen}
        onClose={() => setIsGitOpsOpen(false)}
        plan={activePlan}
        githubRepo={connectionSettings.githubRepo}
        githubBranch={connectionSettings.githubBranch}
      />

      <ErrorDiagnosisModal
        isOpen={!!diagnosisStep}
        onClose={() => setDiagnosisStep(null)}
        step={diagnosisStep}
        onApplyFix={(fixedStep) => {
          handleUpdateStep(fixedStep);
          setDiagnosisStep(null);
        }}
      />

      {/* Global Footer */}
      <footer className="border-t border-slate-800/80 bg-[#0B0F19] py-4 px-6 mt-12 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-slate-300">LAYA</span>
            <span>·</span>
            <span>Enterprise ServiceNow Scoped Metadata Automation</span>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-slate-400">
            <span>Scoped App: <code className="text-cyan-300 font-mono">x_sn_build</code></span>
            <span>•</span>
            <span>AES-256 Encrypted</span>
            <span>•</span>
            <span>ServiceNow Washington DC Patch 4+</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
