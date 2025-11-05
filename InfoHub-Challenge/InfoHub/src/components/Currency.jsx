import { useState } from "react";

function Currency() {
  const [amount, setAmount] = useState(1);
  const [data, setData] = useState(null);

  const convert = () => {
    fetch(`http://localhost:3001/api/currency?amount=${amount}`)
      .then(res => res.json())
      .then(setData);
  };

  return (
    <div>
      <h2>💱 Currency Converter</h2>
      <input type="number" value={amount} onChange={e => setAmount(e.target.value)} />
      <button onClick={convert}>Convert</button>
      {data && (
        <p>USD: {data.usd} | EUR: {data.eur}</p>
      )}
    </div>
  );
}

export default Currency;