import type { Policy, DecisionResult } from './types';

// Fixed initial policies
const policy: Policy = {
  min_confidence: 0.7,
  max_cost_per_task: 1.0,
};

export function getPolicies(): Policy {
    return policy;
}

export function checkPolicies(decisionResult: DecisionResult): 'Pass' | 'Fail' {
  if (decisionResult.confidence < policy.min_confidence) {
    return 'Fail';
  }
  if (decisionResult.estimatedCost > policy.max_cost_per_task) {
    return 'Fail';
  }
  return 'Pass';
}
