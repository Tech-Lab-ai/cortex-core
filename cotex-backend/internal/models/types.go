package models

import "time"

// Decision represents the possible outcomes of a decision engine evaluation.
type Decision string

const (
	DecisionApproved Decision = "approved"
	DecisionRejected Decision = "rejected"
)

// DecideRequest is the structure for incoming decision requests.
type DecideRequest struct {
	Task        string      `json:"task"`
	Payload     string      `json:"payload"`
	Constraints Constraints `json:"constraints"`
}

// Constraints defines the rules that a decision must adhere to.
type Constraints struct {
	MaxCost float64 `json:"maxCost"`
}

// DecideResponse is the structure for the response of a successful decision.
type DecideResponse struct {
	ID           string    `json:"id"`
	Decision     Decision  `json:"decision"`
	Confidence   float64   `json:"confidence"`
	QualityScore int       `json:"qualityScore"`
	Cost         float64   `json:"cost"`
	Timestamp    time.Time `json:"timestamp"`
}

// LedgerEntry represents a single, recorded decision in the system ledger.
// It's the auditable record of what was decided and why.
type LedgerEntry struct {
	ID           string    `json:"id"`
	Task         string    `json:"task"`
	Decision     Decision  `json:"decision"`
	Confidence   float64   `json:"confidence"`
	QualityScore int       `json:"qualityScore"`
	Cost         float64   `json:"cost"`
	Timestamp    time.Time `json:"timestamp"`
}

// Policy defines the governance rules for the decision engine.
type Policy struct {
	MinConfidence  float64
	MaxCostPerTask float64
}

// ErrorResponse is a generic JSON error response.
type ErrorResponse struct {
	Error string `json:"error"`
}
