export type Decision = 'Allow' | 'Deny' | 'Escalate';

export interface DecisionResult {
  decision: Decision;
  confidence: number;
  quality: number;
  estimatedCost: number;
}

export interface LedgerEntry extends DecisionResult {
  id: string;
  timestamp: string;
  task: string;
  policy_evaluation: 'Pass' | 'Fail';
}

export interface Policy {
  min_confidence: number;
  max_cost_per_task: number;
}
