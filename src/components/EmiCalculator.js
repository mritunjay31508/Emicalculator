import React, { useState, useEffect } from "react";
import DonutChart from "./DonutChart";
import "./EmiCalculator.css";

export default function EmiCalculator() {
  const [loanAmount, setLoanAmount] = useState(5000000);
  const [interestRate, setInterestRate] = useState(7.5);
  const [loanTenure, setLoanTenure] = useState(10);
  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    calculateEMI();
  }, [loanAmount, interestRate, loanTenure]);

  const calculateEMI = () => {
    const P = loanAmount;
    const R = interestRate / 12 / 100;
    const N = loanTenure * 12;
    const emiValue = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    const totalPayable = emiValue * N;
    const totalInt = totalPayable - P;

    setEmi(emiValue.toFixed(0));
    setTotalInterest(totalInt.toFixed(0));
    setTotalAmount(totalPayable.toFixed(0));
  };

  return (
    <div className="emi-container">
      <h2 className="heading">🏠 Home Loan EMI Calculator</h2>
      <div className="emi-content">
        {/* Left Panel */}
        <div className="emi-left">
          <div className="slider-box">
            <label>Loan amount</label>
            <input
              type="range"
              min="100000"
              max="20000000"
              step="10000"
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
            />
            <p className="value">₹ {loanAmount.toLocaleString()}</p>
          </div>

          <div className="slider-box">
            <label>Rate of interest (p.a)</label>
            <input
              type="range"
              min="1"
              max="15"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
            />
            <p className="value">{interestRate}%</p>
          </div>

          <div className="slider-box">
            <label>Loan tenure</label>
            <input
              type="range"
              min="1"
              max="30"
              step="1"
              value={loanTenure}
              onChange={(e) => setLoanTenure(Number(e.target.value))}
            />
            <p className="value">{loanTenure} Yr</p>
          </div>

          <div className="result-box">
            <p>
              <strong>Monthly EMI:</strong> ₹ {emi.toLocaleString()}
            </p>
            <p>
              <strong>Principal amount:</strong> ₹ {loanAmount.toLocaleString()}
            </p>
            <p>
              <strong>Total interest:</strong> ₹ {Number(totalInterest).toLocaleString()}
            </p>
            <p>
              <strong>Total amount:</strong> ₹ {Number(totalAmount).toLocaleString()}
            </p>
          </div>
        </div>

        {/* Right Panel */}
        <div className="emi-right">
          <DonutChart
            principal={parseFloat(loanAmount)}
            interest={parseFloat(totalInterest)}
          />
        </div>
      </div>
    </div>
  );
}
