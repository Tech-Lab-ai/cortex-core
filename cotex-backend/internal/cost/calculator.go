package cost

// Calculator estimates the cost of a decision task.
type Calculator struct{}

// NewCalculator creates a new cost calculator.
func NewCalculator() *Calculator {
	return &Calculator{}
}

// CalculateCostForTask provides a mock cost based on task payload length.
// In a real system, this would be a more complex calculation.
func (c *Calculator) CalculateCostForTask(payload string) float64 {
	// Example rule: 0.01 units per 100 bytes of payload.
	cost := float64(len(payload)) / 100.0 * 0.01
	return cost
}
