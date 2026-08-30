import { 
  InstanceTelemetry, 
  JiraStory, 
  AuditLogEntry, 
  SampleBRD, 
  DeploymentPlan,
  InstanceConnectionSettings 
} from '../types';

export const INITIAL_CONNECTION_SETTINGS: InstanceConnectionSettings = {
  instanceUrl: 'https://dev184920.service-now.com',
  authType: 'oauth_client_credentials',
  clientId: 'layabuild_oauth_app_prod_01',
  clientSecret: '••••••••••••••••••••••••••••',
  username: 'admin',
  appScope: 'x_sn_build_asset',
  scopePrefix: 'x_sn_build_',
  connected: true,
  lastPingMs: 42,
  aiProvider: 'claude-3-7-sonnet',
  aiApiKey: 'sk-ant-api03-•••••••••••••••••••••••••••••••••••••••',
  promptCachingEnabled: true,
  jiraUrl: 'https://acme-enterprises.atlassian.net',
  jiraEmail: 'devops-lead@acme-enterprises.com',
  jiraApiToken: '••••••••••••••••••••••••••••',
  jiraProjectKey: 'SN',
  jiraSyncEnabled: true,
  githubRepo: 'acme-corp/servicenow-metadata-gitops',
  githubBranch: 'main',
  githubToken: 'ghp_••••••••••••••••••••••••••••••••••••',
  githubAutoPr: true,
};

export const INITIAL_TELEMETRY: InstanceTelemetry = {
  instanceName: 'dev184920 (Washington DC Patch 4)',
  instanceUrl: 'https://dev184920.service-now.com',
  environment: 'dev',
  healthScore: 96,
  upgradeReadiness: 98,
  schemaPurity: 94,
  apiQuotaUsed: 42350,
  apiQuotaTotal: 100000,
  dbStorageUsedGb: 14.8,
  dbStorageTotalGb: 50.0,
  activeCustomTables: 18,
  activeFlows: 34,
  activeScriptIncludes: 62,
  activeBusinessRules: 89,
  activeAcls: 142,
  latencyMs: 38,
  version: 'Washington DC Patch 4 Hotfix 1',
};

export const SAMPLE_BRDS: SampleBRD[] = [
  {
    id: 'brd-asset-return',
    title: 'Enterprise Asset Management & Employee Hardware Return',
    badge: 'Hardware Lifecycle',
    targetScope: 'x_sn_build_asset',
    description: 'Custom table x_sn_build_asset_return extending Task with SLA triggers, courier tracking reference, notification events, and Flow Designer approval loop.',
    complexity: 'Enterprise',
    estimatedStoryPoints: 13,
    rawText: `BUSINESS REQUIREMENT DOCUMENT (BRD)
Project: Global IT Asset Decommissioning & Return Management
Target Scope: x_sn_build_asset

1. Core Data Model:
- Create custom table [x_sn_build_asset_return] extending [task].
- Include fields:
  * hardware_asset (Reference to alm_hardware, Mandatory)
  * returning_employee (Reference to sys_user, Mandatory)
  * return_reason (Choice: Damaged, Refresh Cycle, Termination, Relocation)
  * courier_tracking_number (String, 100 max)
  * inspection_status (Choice: Pending, Passed, Grade B, Damaged Beyond Repair)
  * estimated_residual_value (Currency / Decimal)
  * return_label_generated (Boolean, default false)

2. Business Logic & Automation:
- Business Rule [x_sn_build_validate_return_reason]: Before Insert/Update. Prevent closing return ticket if inspection_status is 'Pending'.
- Script Include [AssetReturnHelper]: Calculate depreciation based on acquisition date from alm_hardware.
- UI Policy [Mandatory Tracking Number]: When return_label_generated is true, make courier_tracking_number mandatory.

3. Flow Designer Workflow:
- Flow [Asset Return Verification Flow]: Trigger on insert when return_reason == 'Termination'. Route approval to IT Asset Manager, send email with FedEx return label PDF, and update asset state to 'In Transit'.

4. Security & Governance:
- ACL [x_sn_build_asset_return.*]: Read for all authenticated users, Write/Create restricted to role 'x_sn_build_asset_user' and 'itil'.`
  },
  {
    id: 'brd-major-incident',
    title: 'ITSM Major Incident Executive War Room & Bridge Orchestration',
    badge: 'ITSM Automation',
    targetScope: 'x_sn_build_incident',
    description: 'Major Incident bridge automation, P1 escalation matrix, automated Teams/Zoom war room generation, and 30-minute executive briefing notifications.',
    complexity: 'High Compliance',
    estimatedStoryPoints: 21,
    rawText: `BUSINESS REQUIREMENT DOCUMENT (BRD)
Project: Automated P1 Executive Incident War Room & Orchestration
Target Scope: x_sn_build_incident

1. Table Extensions:
- Extend [incident] with custom fields:
  * x_sn_build_is_war_room_active (Boolean, default false)
  * x_sn_build_executive_commander (Reference to sys_user)
  * x_sn_build_bridge_url (URL, 255)
  * x_sn_build_business_loss_per_hour (Currency)
  * x_sn_build_last_exec_briefing (GlideDateTime)

2. Automation & Scripting:
- Business Rule [Auto Trigger War Room on P1]: Trigger on Priority change to 1 - Critical. Auto-invoke Script Include [WarRoomProvisioner] to generate dynamic conference bridge link.
- Script Include [WarRoomProvisioner]: Builds payload, calculates impacted CI revenue impact, and notifies on-call rota via PagerDuty/SMS.
- UI Policy: Lock down incident priority and severity modifications to 'x_sn_build_mim_manager' once war room is active.

3. Workflow Studio / Flow:
- Flow [Major Incident 30m Cadence]: Runs recurring timer every 30 minutes while incident is active, sends synthesized status summary to VP Distribution List.`
  },
  {
    id: 'brd-security-retention',
    title: 'SecOps Automated Threat Log Scrubbing & Retention Policy',
    badge: 'Security & Compliance',
    targetScope: 'x_sn_build_secops',
    description: 'HIPAA and SOC2 compliant log retention policy engine for sn_si_incident with AES-256 audit archiving and auto-purge data policies.',
    complexity: 'Standard',
    estimatedStoryPoints: 8,
    rawText: `BUSINESS REQUIREMENT DOCUMENT (BRD)
Project: Automated Threat Log Scrubbing & Policy Enforcer
Target Scope: x_sn_build_secops

1. Requirements:
- Create custom tracking table [x_sn_build_retention_audit_log].
- Add fields: [sanitized_record_count], [executed_by], [archive_checksum], [execution_duration_sec].
- Scheduled Script Execution / Script Include [SecOpsRetentionJob]: Nightly query for security incident attachments older than 365 days. Hash file metadata, write audit log, and archive.
- Business Rule [Prevent Raw IP Exposure]: Mask external IP addresses in work notes for tier-1 SOC analysts.`
  }
];

export const INITIAL_PLAN: DeploymentPlan = {
  id: 'PLAN-SN-9021',
  title: 'Enterprise Asset Management & Hardware Return Workflow',
  scope: 'x_sn_build_asset',
  sourceType: 'brd_document',
  sourceTitle: 'Enterprise Asset Management & Employee Hardware Return',
  createdTime: '2026-08-30 05:14:22 UTC',
  updatedTime: '2026-08-30 05:14:48 UTC',
  status: 'ready_for_review',
  totalStoryPoints: 13,
  targetInstance: 'https://dev184920.service-now.com',
  updateSetName: 'LAYA - Asset Return Scoped Deployment [2026-08-30]',
  updateSetSysId: '9b183ac40f12010098f98d4ec1050ec0',
  aiModelUsed: 'claude-3-7-sonnet (Prompt Caching 94.2%)',
  promptTokens: 3850,
  completionTokens: 1420,
  cacheHitRatio: 0.942,
  steps: [
    {
      id: 'step-01',
      order: 1,
      componentType: 'table',
      action: 'CREATE',
      targetName: 'x_sn_build_asset_return',
      sysClassName: 'sys_db_object',
      scopePrefix: 'x_sn_build_asset',
      summary: 'Create custom table extending Task for Hardware Return processing',
      description: 'Extends task table, enables auto-numbering with prefix AR-, enables audit trail and live UI form view.',
      storyPoints: 3,
      validationStatus: 'validated',
      validationNotes: 'Schema validated against sys_db_object. Superclass task confirmed.',
      approved: true,
      deploymentState: 'pending',
      beforeState: null,
      afterState: {
        name: 'x_sn_build_asset_return',
        label: 'Asset Return Ticket',
        super_class: 'task',
        is_extendable: true,
        access: 'public',
        number_prefix: 'AR',
        number_digits: 7
      },
      rawScriptOrXml: `<?xml version="1.0" encoding="UTF-8"?>
<record_update table="sys_db_object">
  <sys_db_object action="INSERT_OR_UPDATE">
    <name>x_sn_build_asset_return</name>
    <label>Asset Return Ticket</label>
    <super_class display_value="Task">task</super_class>
    <is_extendable>true</is_extendable>
    <user_role display_value="x_sn_build_asset_user">x_sn_build_asset_user</user_role>
    <sys_scope display_value="x_sn_build_asset">x_sn_build_asset</sys_scope>
  </sys_db_object>
</record_update>`
    },
    {
      id: 'step-02',
      order: 2,
      componentType: 'field',
      action: 'CREATE',
      targetName: 'hardware_asset',
      sysClassName: 'sys_dictionary',
      scopePrefix: 'x_sn_build_asset',
      summary: 'Add Reference field pointing to alm_hardware',
      description: 'Creates reference dictionary element with foreign key verification against ALM Hardware table.',
      storyPoints: 1,
      validationStatus: 'validated',
      validationNotes: 'Target reference alm_hardware exists on dev184920 instance.',
      approved: true,
      deploymentState: 'pending',
      beforeState: null,
      afterState: {
        table: 'x_sn_build_asset_return',
        element: 'hardware_asset',
        column_label: 'Hardware Asset',
        internal_type: 'reference',
        reference: 'alm_hardware',
        mandatory: true,
        reference_qual: 'install_status!=7'
      }
    },
    {
      id: 'step-03',
      order: 3,
      componentType: 'field',
      action: 'CREATE',
      targetName: 'return_reason',
      sysClassName: 'sys_dictionary',
      scopePrefix: 'x_sn_build_asset',
      summary: 'Add Choice field for Return Reason',
      description: 'Includes choices: Damaged, Refresh Cycle, Termination, Relocation with default value Termination.',
      storyPoints: 1,
      validationStatus: 'validated',
      validationNotes: 'Choice list values standardized in sys_choice.',
      approved: true,
      deploymentState: 'pending',
      beforeState: null,
      afterState: {
        table: 'x_sn_build_asset_return',
        element: 'return_reason',
        column_label: 'Return Reason',
        internal_type: 'choice',
        choice: 1,
        choices: [
          { label: 'Damaged', value: 'damaged' },
          { label: 'Refresh Cycle', value: 'refresh_cycle' },
          { label: 'Termination', value: 'termination' },
          { label: 'Relocation', value: 'relocation' }
        ],
        mandatory: true
      }
    },
    {
      id: 'step-04',
      order: 4,
      componentType: 'field',
      action: 'CREATE',
      targetName: 'courier_tracking_number',
      sysClassName: 'sys_dictionary',
      scopePrefix: 'x_sn_build_asset',
      summary: 'Add String field for Courier Tracking Number',
      description: 'Maximum length 100 characters with auto-trim whitespace.',
      storyPoints: 1,
      validationStatus: 'validated',
      validationNotes: 'String length validated.',
      approved: true,
      deploymentState: 'pending',
      beforeState: null,
      afterState: {
        table: 'x_sn_build_asset_return',
        element: 'courier_tracking_number',
        column_label: 'Courier Tracking Number',
        internal_type: 'string',
        max_length: 100,
        mandatory: false
      }
    },
    {
      id: 'step-05',
      order: 5,
      componentType: 'business_rule',
      action: 'CREATE',
      targetName: 'Validate Return Reason on Close',
      sysClassName: 'sys_script',
      scopePrefix: 'x_sn_build_asset',
      summary: 'Business Rule: Prevent closure when inspection status is Pending',
      description: 'Runs Before Update when state changes to Closed Complete or Closed Incomplete.',
      storyPoints: 2,
      validationStatus: 'validated',
      validationNotes: 'Condition script syntax validated with zero restricted GlideRecord invocations.',
      approved: true,
      deploymentState: 'pending',
      beforeState: null,
      afterState: {
        table: 'x_sn_build_asset_return',
        name: 'Validate Return Reason on Close',
        when: 'before',
        action_insert: false,
        action_update: true,
        condition: 'current.state.changesTo(3) || current.state.changesTo(4)',
        script: `(function executeRule(current, previous /*null when async*/) {
    if (current.inspection_status == 'pending') {
        gs.addErrorMessage('Cannot close Asset Return ticket while Inspection Status is still Pending.');
        current.setAbortAction(true);
    }
})(current, previous);`
      },
      rawScriptOrXml: `(function executeRule(current, previous /*null when async*/) {
    if (current.inspection_status == 'pending') {
        gs.addErrorMessage('Cannot close Asset Return ticket while Inspection Status is still Pending.');
        current.setAbortAction(true);
    }
})(current, previous);`
    },
    {
      id: 'step-06',
      order: 6,
      componentType: 'script_include',
      action: 'CREATE',
      targetName: 'AssetReturnDepreciationHelper',
      sysClassName: 'sys_script_include',
      scopePrefix: 'x_sn_build_asset',
      summary: 'Script Include: Residual Value & Depreciation Calculator',
      description: 'Callable utility to compute book value using straight-line 36-month depreciation model.',
      storyPoints: 2,
      validationStatus: 'validated',
      validationNotes: 'Exported as public scoped Script Include accessible to client scripts.',
      approved: true,
      deploymentState: 'pending',
      beforeState: null,
      afterState: {
        name: 'AssetReturnDepreciationHelper',
        api_name: 'x_sn_build_asset.AssetReturnDepreciationHelper',
        access: 'public',
        client_callable: true,
        script: `var AssetReturnDepreciationHelper = Class.create();
AssetReturnDepreciationHelper.prototype = Object.extendsObject(global.AbstractAjaxProcessor, {
    calculateResidualValue: function(assetSysId) {
        var grAsset = new GlideRecordSecure('alm_hardware');
        if (grAsset.get(assetSysId)) {
            var cost = parseFloat(grAsset.getValue('cost') || 0);
            var installed = new GlideDateTime(grAsset.getValue('installed'));
            var now = new GlideDateTime();
            var months = GlideDateTime.subtract(installed, now).getDayPart() / 30.0;
            var residual = Math.max(0, cost - (cost * (months / 36.0)));
            return residual.toFixed(2);
        }
        return '0.00';
    },
    type: 'AssetReturnDepreciationHelper'
});`
      },
      rawScriptOrXml: `var AssetReturnDepreciationHelper = Class.create();
AssetReturnDepreciationHelper.prototype = Object.extendsObject(global.AbstractAjaxProcessor, {
    calculateResidualValue: function(assetSysId) {
        var grAsset = new GlideRecordSecure('alm_hardware');
        if (grAsset.get(assetSysId)) {
            var cost = parseFloat(grAsset.getValue('cost') || 0);
            var installed = new GlideDateTime(grAsset.getValue('installed'));
            var now = new GlideDateTime();
            var months = GlideDateTime.subtract(installed, now).getDayPart() / 30.0;
            var residual = Math.max(0, cost - (cost * (months / 36.0)));
            return residual.toFixed(2);
        }
        return '0.00';
    },
    type: 'AssetReturnDepreciationHelper'
});`
    },
    {
      id: 'step-07',
      order: 7,
      componentType: 'ui_policy',
      action: 'CREATE',
      targetName: 'Mandatory Tracking Number When Label Generated',
      sysClassName: 'sys_ui_policy',
      scopePrefix: 'x_sn_build_asset',
      summary: 'UI Policy: Dynamic Mandatory requirement for Courier Tracking',
      description: 'Applies on client when return_label_generated is true.',
      storyPoints: 1,
      validationStatus: 'validated',
      validationNotes: 'UI Policy action elements linked.',
      approved: true,
      deploymentState: 'pending',
      beforeState: null,
      afterState: {
        table: 'x_sn_build_asset_return',
        short_description: 'Mandatory Tracking Number When Label Generated',
        conditions: 'return_label_generated=true',
        on_load: true,
        reverse_if_false: true,
        actions: [
          { field: 'courier_tracking_number', mandatory: 'true', visible: 'true' }
        ]
      }
    },
    {
      id: 'step-08',
      order: 8,
      componentType: 'flow_designer',
      action: 'CREATE',
      targetName: 'Asset Return Verification Flow',
      sysClassName: 'sys_hub_flow',
      scopePrefix: 'x_sn_build_asset',
      summary: 'Flow Designer: IT Asset Manager Approval & Label Dispatch',
      description: 'Triggered on record insert when return_reason == termination. Routes approval and sets hardware state.',
      storyPoints: 2,
      validationStatus: 'validated',
      validationNotes: 'Flow Designer sub-actions and notification templates verified.',
      approved: true,
      deploymentState: 'pending',
      beforeState: null,
      afterState: {
        name: 'Asset Return Verification Flow',
        description: 'Auto-orchestrated approval and FedEx return label dispatch',
        trigger_type: 'record_create',
        table: 'x_sn_build_asset_return',
        condition: 'return_reason=termination'
      }
    }
  ]
};

export const MOCK_JIRA_STORIES: JiraStory[] = [
  {
    id: 'jira-101',
    key: 'SN-101',
    summary: 'Hardware Asset Return Tracking & Depreciation Calculation',
    description: 'As an IT Asset Manager, I need a dedicated table and automation to track hardware returns for departing staff and auto-compute depreciated value.',
    acceptanceCriteria: [
      'Create custom table extending Task with AR- numbering',
      'Add reference to alm_hardware and choice field return_reason',
      'Compute residual value using 3-year linear depreciation',
      'Lock closing ticket until inspection is completed'
    ],
    priority: 'High',
    status: 'Ready for LAYA',
    storyPoints: 13,
    assignee: {
      name: 'Sarah Chen (Platform Lead)',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80'
    },
    components: ['sys_db_object', 'sys_script', 'sys_script_include', 'sys_hub_flow'],
    targetScope: 'x_sn_build_asset'
  },
  {
    id: 'jira-102',
    key: 'SN-102',
    summary: 'P1 Incident Automated War Room Conference Bridge & 30m Notification',
    description: 'Auto-provision Teams/Zoom bridge and recurring executive status broadcast when incident priority escalates to P1 Critical.',
    acceptanceCriteria: [
      'Extend incident with executive war room flags',
      'Trigger script include to provision bridge URL on priority=1',
      'Execute Flow cadence every 30m to broadcast executive brief'
    ],
    priority: 'Highest',
    status: 'Ready for LAYA',
    storyPoints: 21,
    assignee: {
      name: 'Marcus Vance (Principal Architect)',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80'
    },
    components: ['sys_dictionary', 'sys_script', 'sys_hub_flow'],
    targetScope: 'x_sn_build_incident'
  },
  {
    id: 'jira-103',
    key: 'SN-103',
    summary: 'Automated SecOps Retention Archive & PII Data Policy',
    description: 'Purge SOC attachment logs older than 365 days while preserving cryptographic hashes in audit record.',
    acceptanceCriteria: [
      'Create retention audit log table',
      'Implement scheduled script execution for SOC compliance',
      'Mask raw IP strings in work notes for Tier 1 analysts'
    ],
    priority: 'Medium',
    status: 'To Do',
    storyPoints: 8,
    assignee: {
      name: 'Elena Rostova (SecOps Engineer)',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80'
    },
    components: ['sys_db_object', 'sys_script', 'sys_data_policy'],
    targetScope: 'x_sn_build_secops'
  }
];

export const MOCK_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'log-001',
    timestamp: '2026-08-30 04:12:09 UTC',
    user: 'admin (sarah.chen)',
    action: 'CREATE',
    targetMetadata: 'x_sn_build_asset_return',
    sysClassName: 'sys_db_object',
    updateSet: 'LAYA - Asset Return Scoped Deployment [2026-08-30]',
    instance: 'dev184920.service-now.com',
    status: 'SUCCESS',
    details: 'Created custom table with superclass task. Auto-numbered with AR- prefix.',
    diffSummary: '+Table: x_sn_build_asset_return (superclass: task)'
  },
  {
    id: 'log-002',
    timestamp: '2026-08-30 04:12:11 UTC',
    user: 'admin (sarah.chen)',
    action: 'CREATE',
    targetMetadata: 'hardware_asset',
    sysClassName: 'sys_dictionary',
    updateSet: 'LAYA - Asset Return Scoped Deployment [2026-08-30]',
    instance: 'dev184920.service-now.com',
    status: 'SUCCESS',
    details: 'Added reference dictionary element pointing to alm_hardware.',
    diffSummary: '+Field: hardware_asset (reference: alm_hardware, mandatory: true)'
  },
  {
    id: 'log-003',
    timestamp: '2026-08-30 04:12:14 UTC',
    user: 'admin (sarah.chen)',
    action: 'CREATE',
    targetMetadata: 'Validate Return Reason on Close',
    sysClassName: 'sys_script',
    updateSet: 'LAYA - Asset Return Scoped Deployment [2026-08-30]',
    instance: 'dev184920.service-now.com',
    status: 'SUCCESS',
    details: 'Compiled and installed before-update Business Rule.',
    diffSummary: '+Business Rule: Validate Return Reason on Close (condition: state.changesTo(3))'
  },
  {
    id: 'log-004',
    timestamp: '2026-08-29 19:40:15 UTC',
    user: 'admin (marcus.vance)',
    action: 'UPDATE',
    targetMetadata: 'AssetReturnDepreciationHelper',
    sysClassName: 'sys_script_include',
    updateSet: 'LAYA - Asset Return Optimization v1.1',
    instance: 'dev184920.service-now.com',
    status: 'SUCCESS',
    details: 'Differential update applied: Adjusted straight-line depreciation formula parameter to 36 months.',
    diffSummary: '~Script Include: AssetReturnDepreciationHelper (36 months calculation)'
  }
];
