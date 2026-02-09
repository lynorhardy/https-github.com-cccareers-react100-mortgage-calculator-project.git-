import { useState } from "react";
import "./App.css";

function App() {
  const [balance, setBalance] = useState("");
  const [rate, setRate] = useState("");
  const [term, setTerm] = useState("15");
  const [output, setOutput] = useState("");

  function calculate(balance, rate, term) {
    const P = Number(balance);
    const annualRate = Number(rate);
    const years = Number(term);

    if (!Number.isFinite(P) || P <= 0 || !Number.isFinite(annualRate) || annualRate < 0 || !years) {
      setOutput("Please enter valid inputs.");
      return;
    }

    const r = annualRate / 100 / 12;
    const n = years * 12;

    let M;
    if (r === 0) {
      M = P / n;
    } else {
      const pow = Math.pow(1 + r, n);
      M = (P * (r * pow)) / (pow - 1);
    }

    setOutput(`$${M.toFixed(2)} is your payment`);
  }

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Mortgage Calculator</h1>

        {/* Loan Balance */}
        <div className="field">
          <label className="label">
            Loan Balance
            <div className="moneyField">
              <span className="prefix">$</span>
              <input
                className="input inputMoney"
                type="number"
                data-testid="balance"
                value={balance}
                onChange={(e) => setBalance(e.target.value)}
                placeholder="0"
                min="0"
              />
            </div>
          </label>
        </div>

        {/* Interest Rate */}
        <div className="field">
          <label className="label">
            Interest Rate (%)
            <input
              className="input"
              type="number"
              step="0.01"
              data-testid="rate"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              placeholder="0.00"
              min="0"
            />
          </label>
        </div>

        {/* Loan Term */}
        <div className="field">
          <label className="label">
            Loan Term (years)
            <select
              className="input"
              data-testid="term"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
            >
              <option value="15">15</option>
              <option value="30">30</option>
            </select>
          </label>
        </div>

        {/* Button */}
        <button
          className="button"
          data-testid="submit"
          onClick={() => calculate(balance, rate, term)}
        >
          Calculate
        </button>

        {/* Output */}
        <div className="outputWrap">
          <div id="output" data-testid="output" className="output">
            {output}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
