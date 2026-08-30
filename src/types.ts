export type Environment = 'dev' | 'subprod' | 'prod';
export type UserRole = 'x_sn_build_admin' | 'x_sn_build_developer' | 'x_sn_build_viewer';
export type DeploymentMode = 'saas' | 'self-hosted';

export type ComponentType = 
  | 'table' 
  | 'field' 
  | 'business_rule' 
  | 'script_include' 
  | 'flow_designer' 
  | 'acl_rule' 
  | 'ui_policy' 
  | 'client_script' 
  | 'data_policy';

export type PlanAction = 'CREATE' | 'UPDATE' | 'DELETE' | 'SKIP';

export type StepValidationStatus = 'validated' | 'warning' | 'error' | 'pending';

export interface MetadataPlanStep {
  id: string;
  order: number;
  componentType: ComponentType;
  action: PlanAction;
  targetName: string;
  sysClassName: string;
  scopePrefix: string;
  summary: string;
  description: string;
  storyPoints: number;
  validationStatus: StepValidationStatus;
  validationNotes?: string;
  approved: boolean;
  deploymentState: 'pending' | 'deploying' | 'success' | 'failed' | 'rolled_back';
  deploymentTimestamp?: string;
  executionDurationMs?: number;
  beforeState?: Record<string, any> | null;
  afterState: Record<string, any>;
  rawScriptOrXml?: string;
  diffCode?: {
    original?: string;
    modified: string;
  };
}

export interface DeploymentPlan {
  id: string;
  title: string;
  scope: string;
  sourceType: 'natural_language' | 'brd_document' | 'jira_story';
  sourceTitle?: string;
  createdTime: string;
  updatedTime: string;
  status: 'draft' | 'planning' | 'ready_for_review' | 'partially_approved' | 'approved' | 'deploying' | 'deployed' | 'error' | 'rolled_back';
  totalStoryPoints: number;
  targetInstance: string;
  updateSetName: string;
  updateSetSysId?: string;
  steps: MetadataPlanStep[];
  aiModelUsed: string;
  promptTokens: number;
  completionTokens: number;
  cacheHitRatio: number;
}

export interface InstanceTelemetry {
  instanceName: string;
  instanceUrl: string;
  environment: Environment;
  healthScore: number;
  upgradeReadiness: number;
  schemaPurity: number;
  apiQuotaUsed: number;
  apiQuotaTotal: number;
  dbStorageUsedGb: number;
  dbStorageTotalGb: number;
  activeCustomTables: number;
  activeFlows: number;
  activeScriptIncludes: number;
  activeBusinessRules: number;
  activeAcls: number;
  latencyMs: number;
  version: string;
}

export interface JiraStory {
  id: string;
  key: string;
  summary: string;
  description: string;
  acceptanceCriteria: string[];
  priority: 'Highest' | 'High' | 'Medium' | 'Low';
  status: 'To Do' | 'In Progress' | 'Ready for LAYA' | 'Deployed';
  storyPoints: number;
  assignee: {
    name: string;
    avatar: string;
  };
  components: string[];
  targetScope: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  targetMetadata: string;
  sysClassName: string;
  updateSet: string;
  instance: string;
  status: 'SUCCESS' | 'WARNING' | 'FAILED' | 'ROLLED_BACK';
  details: string;
  diffSummary?: string;
}

export interface InstanceConnectionSettings {
  instanceUrl: string;
  authType: 'oauth_client_credentials' | 'basic_admin';
  clientId?: string;
  clientSecret?: string;
  username?: string;
  password?: string;
  appScope: string;
  scopePrefix: string;
  connected: boolean;
  lastPingMs: number;
  aiProvider: 'claude-3-7-sonnet' | 'claude-3-5-sonnet' | 'gemini-2-5-pro';
  aiApiKey: string;
  promptCachingEnabled: boolean;
  jiraUrl: string;
  jiraEmail: string;
  jiraApiToken: string;
  jiraProjectKey: string;
  jiraSyncEnabled: boolean;
  githubRepo: string;
  githubBranch: string;
  githubToken: string;
  githubAutoPr: boolean;
}

export interface SampleBRD {
  id: string;
  title: string;
  badge: string;
  targetScope: string;
  rawText: string;
  description: string;
  complexity: 'Standard' | 'Enterprise' | 'High Compliance';
  estimatedStoryPoints: number;
}
