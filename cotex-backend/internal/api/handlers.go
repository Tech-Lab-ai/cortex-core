package api

import (
	"encoding/json"
	"log"
	"net/http"

	"cotex-backend/internal/cost"
	"cotex-backend/internal/decision"
	"cotex-backend/internal/ledger"
	"cotex-backend/internal/models"
	"cotex-backend/internal/policy"
)

// Handlers holds the dependencies for the API handlers.
type Handlers struct {
	decisionEngine *decision.Engine
	policyEngine   *policy.Engine
	costCalculator *cost.Calculator
	ledger         *ledger.Ledger
}

// NewHandlers creates a new Handlers struct with all dependencies.
func NewHandlers(de *decision.Engine, pe *policy.Engine, cc *cost.Calculator, l *ledger.Ledger) *Handlers {
	return &Handlers{
		decisionEngine: de,
		policyEngine:   pe,
		costCalculator: cc,
		ledger:         l,
	}
}

// HealthCheckHandler returns the health status of the service.
func (h *Handlers) HealthCheckHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		writeError(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]string{
		"status":  "ok",
		"service": "cotex-backend",
	})
}

// DecideHandler processes a decision request.
func (h *Handlers) DecideHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		writeError(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	var req models.DecideRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeError(w, "Invalid request body", http.StatusBadRequest)
		return
	}

	// 1. Calculate the estimated cost of the task.
	calculatedCost := h.costCalculator.CalculateCostForTask(req.Payload)

	// 2. Get a decision from the engine.
	decisionResult := h.decisionEngine.MakeDecision(req.Task)
	
	// 3. Check the decision against all policies.
	if err := h.policyEngine.Check(decisionResult, calculatedCost, req.Constraints); err != nil {
		log.Printf("Policy violation for task '%s': %v", req.Task, err)
		writeError(w, err.Error(), http.StatusForbidden)
		return
	}

	// 4. Record the final decision in the ledger.
	ledgerEntry := h.ledger.RecordDecision(
		req.Task,
		decisionResult.Decision,
		decisionResult.Confidence,
		calculatedCost,
		decisionResult.QualityScore,
	)

	log.Printf("Decision recorded: ID=%s Task='%s' Decision=%s Confidence=%.2f",
		ledgerEntry.ID, ledgerEntry.Task, ledgerEntry.Decision, ledgerEntry.Confidence)
		
	// 5. Respond to the client.
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(models.DecideResponse{
		ID:           ledgerEntry.ID,
		Decision:     ledgerEntry.Decision,
		Confidence:   ledgerEntry.Confidence,
		QualityScore: ledgerEntry.QualityScore,
		Cost:         ledgerEntry.Cost,
		Timestamp:    ledgerEntry.Timestamp,
	})
}

// writeError is a helper to format and send a JSON error message.
func writeError(w http.ResponseWriter, message string, statusCode int) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(statusCode)
	json.NewEncoder(w).Encode(models.ErrorResponse{Error: message})
}
