export type WorkflowStage =
  | 'Customer Request'
  | 'Review'
  | 'Approval'
  | 'Processing'
  | 'Completion';

export const WORKFLOW_STAGES: WorkflowStage[] = [
  'Customer Request',
  'Review',
  'Approval',
  'Processing',
  'Completion',
];

export const SAMPLE_OWNERS = [
  'Operations Desk',
  'Accounts Lead',
  'Branch Supervisor',
  'Fulfilment Team',
];

export interface WorkflowTask {
  id: string;
  workflowName: string;
  title: string;
  department: string;
  owner: string;
  stage: WorkflowStage;
  notes: string;
  history: string[];
}

export const INITIAL_WORKFLOW_TASKS: WorkflowTask[] = [
  {
    id: 'WF-501',
    workflowName: 'Vendor Onboarding',
    title: 'Onboard Highrange Packaging Supplier',
    department: 'Procurement',
    owner: 'Operations Desk',
    stage: 'Review',
    notes: 'GST & bank verification documents uploaded for internal review.',
    history: ['Customer Request logged', 'Moved to Review'],
  },
  {
    id: 'WF-502',
    workflowName: 'Service Request Approval',
    title: 'Custom Billing Terminal Setup — Branch 02',
    department: 'IT & Operations',
    owner: 'Branch Supervisor',
    stage: 'Approval',
    notes: 'Hardware specification verified; awaiting manager sign-off.',
    history: ['Customer Request logged', 'Moved to Review', 'Moved to Approval'],
  },
  {
    id: 'WF-503',
    workflowName: 'Credit Limit Revision',
    title: 'Wholesale Partner Tier Upgrade',
    department: 'Finance',
    owner: 'Accounts Lead',
    stage: 'Customer Request',
    notes: 'Submitted by regional sales coordinator for quarterly review.',
    history: ['Customer Request logged'],
  },
];

export function getNextWorkflowStage(current: WorkflowStage): WorkflowStage | null {
  const idx = WORKFLOW_STAGES.indexOf(current);
  if (idx === -1 || idx >= WORKFLOW_STAGES.length - 1) return null;
  return WORKFLOW_STAGES[idx + 1] ?? null;
}
