import { useState } from "react";

function Quote() {
  const [quote, setQuote] = useState("");

  const getQuote = () => {
    fetch("http://localhost:3001/api/quote")
      .then(res => res.json())
      .then(data => setQuote(data.quote));
  };

  return (
    <div>
      <h2>💡 Quote</h2>
      <button onClick={getQuote}>Get Quote</button>
      {quote && <p>"{quote}"</p>}
    </div>
  );
}

export default Quote;