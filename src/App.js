import React, { useState } from "react";

function App() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState("");

  const checkEvenOdd = () => {
    if (number === "") {
      setResult("Please enter a number");
      return;
    }

    if (Number(number) % 2 === 0) {
      setResult(`${number} is Even`);
    } else {
      setResult(`${number} is Odd`);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Even or Odd Checker</h2>

      <input
        type="number"
        placeholder="Enter a number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
      />

      <br /><br />

      <button onClick={checkEvenOdd}>Check</button>

      <h3>{result}</h3>
    </div>
  );
}

export default App;