package policy

import (
	"fmt"

	"cotex-backend/internal/decision"
	"cotex-backend/internal/models"
)

// Engine enforces system-wide governance rules.
type Engine struct {
	policy models.Policy
}

// NewEngine creates a new policy engine with default policies.
func NewEngine() *Engine {
	return &Engine{
		policy: models.Policy{
			MinConfidence:  0.7,   // Decisions must be at least 70% confident.
			MaxCostPerTask: 50.0, // No single task should cost more than 50 units.
		},
	}
}

// Check enforces policies against a decision result and its context.
// It returns an error if any policy is violated.
func (e *Engine) Check(result decision.Result, cost float64, constraints models.Constraints) error {
	if result.Confidence < e.policy.MinConfidence {
		return fmt.Errorf("policy violation: confidence %.2f is below minimum threshold %.2f", result.Confidence, e.policy.MinConfidence)
	}

	if cost > e.policy.MaxCostPerTask {
		return fmt.Errorf("policy violation: calculated cost %.2f exceeds system limit of %.2f", cost, e.policy.MaxCostPerTask)
	}
	
	if cost > constraints.MaxCost {
		return fmt.Errorf("policy violation: calculated cost %.2f exceeds request constraint of %.2f", cost, constraints.MaxCost)
	}

	return nil
}
