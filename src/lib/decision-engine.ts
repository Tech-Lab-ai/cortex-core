import type { DecisionResult, Decision } from './types';

const decisions: Decision[] = ['Allow', 'Deny', 'Escalate'];

export function makeDecision(task: string): DecisionResult {
  // Mocked decision logic based on the task length to make it semi-deterministic for demonstration
  const decisionIndex = task.length % 3;
  const decision = decisions[decisionIndex];

  // Confidence score between 0.6 and 0.95
  const confidence = Math.random() * (0.95 - 0.6) + 0.6;

  // Mocked quality score
  const quality = Math.random();
  
  // Mocked estimated cost
  const estimatedCost = Math.random() * 0.5; // e.g., cost between 0 and 0.5

  return {
    decision,
    confidence: parseFloat(confidence.toFixed(4)),
    quality: parseFloat(quality.toFixed(4)),
    estimatedCost: parseFloat(estimatedCost.toFixed(4)),
  };
}
