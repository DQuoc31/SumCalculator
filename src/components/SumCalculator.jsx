import { useState } from 'react';
import "../App.css";

function SumCalculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);

  const calculateSum = () => {
    if(num1 === "" || num2 === "") {
      alert("Hãy nhập dủ hai số hạng.");
      return;
    }
    if(isNaN(num1)) {
      alert("Số hạng thứ nhất không phải là giá trị số. Vui lòng kiểm tra lại.");
      return;
    }
    if(isNaN(num2)) {
      alert("Số hạng thứ hai không phải là giá trị số. Vui lòng kiểm tra lại.");
      return;
    }
    const sum = Number(num1) + Number(num2);
    setResult(sum);
  };

  return (
    <div className="calculator-container">
      <div className="calculator-box">
        <h1>Sum Calculator</h1>

        <div className="input-group">
          <label>Number 1:</label>
          <input
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Number 2:</label>
          <input
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
          />
        </div>

        <button onClick={calculateSum}>Calculate Sum</button>

        <div className="result-box">
          <p>Result: {result !== null ? result : "--"}</p>
        </div>
      </div>
    </div>
  );
}

export default SumCalculator;