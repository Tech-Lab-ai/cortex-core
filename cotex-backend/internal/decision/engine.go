package decision

import (
	"crypto/sha256"
	"encoding/binary"
	"math"

	"cotex-backend/internal/models"
)

// Engine is the core decision-making component.
type Engine struct{}

// NewEngine creates a new decision engine.
func NewEngine() *Engine {
	return &Engine{}
}

// Result holds the outcome of a decision.
type Result struct {
	Decision     models.Decision
	Confidence   float64
	QualityScore int
}

// MakeDecision processes a task and returns a deterministic decision.
// The logic is mocked but deterministic based on the task content.
func (e *Engine) MakeDecision(task string) Result {
	// Use a hash of the task to generate deterministic values.
	h := sha256.New()
	h.Write([]byte(task))
	hash := h.Sum(nil)

	// --- Deterministic Confidence Score ---
	// Use the first 8 bytes of the hash to create a uint64.
	seed := binary.BigEndian.Uint64(hash[:8])
	// Normalize to a float between 0.0 and 1.0.
	normalized := float64(seed) / float64(math.MaxUint64)
	// Scale to the desired range [0.6, 0.95].
	confidence := 0.6 + normalized*(0.95-0.6)

	// --- Deterministic Decision ---
	decision := models.DecisionApproved
	// Use another byte from the hash to decide.
	if hash[8]%2 == 0 {
		decision = models.DecisionRejected
	}

	// --- Quality Score ---
	// Derived from confidence.
	qualityScore := int(confidence * 100)

	return Result{
		Decision:     decision,
		Confidence:   confidence,
		QualityScore: qualityScore,
	}
}
