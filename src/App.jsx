import { useState } from "react";

export default function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [tenure, setTenure] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();

    const amountValue = Number(amount);
    const rateValue = Number(rate);
    const tenureValue = Number(tenure);

    if (!amount || amountValue <= 0) {
      setResult({ error: "Enter an amount greater than 0." });
      return;
    }
    if (rateValue < 0) {
      setResult({ error: "Interest rate cannot be negative." });
      return;
    }
    if (!tenure || tenureValue < 1 || !Number.isInteger(tenureValue)) {
      setResult({ error: "Tenure must be a whole number of at least 1 month." });
      return;
    }

    const monthlyRate = rateValue / 12 / 100;
    const emi = monthlyRate
      ? (amountValue * monthlyRate * (1 + monthlyRate) ** tenureValue) /
        ((1 + monthlyRate) ** tenureValue - 1)
      : amountValue / tenureValue;

    setResult({
      emi,
      totalInterest: emi * tenureValue - amountValue,
    });
  };

  return (
    <main>
      <h1>Loan EMI Calculator</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Amount
          <input
            type="number"
            min="0"
            step="any"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </label>
        <label>
          Interest rate (% per year)
          <input
            type="number"
            min="0"
            step="any"
            value={rate}
            onChange={(event) => setRate(event.target.value)}
          />
        </label>
        <label>
          Tenure (months)
          <input
            type="number"
            min="1"
            step="1"
            value={tenure}
            onChange={(event) => setTenure(event.target.value)}
          />
        </label>
        <button type="submit">Calculate</button>
      </form>

      {result?.error && <p>{result.error}</p>}
      {result?.emi && (
        <div>
          <p>Monthly EMI: {result.emi.toFixed(2)}</p>
          <p>Total interest: {result.totalInterest.toFixed(2)}</p>
        </div>
      )}
    </main>
  );
}
