import { useState } from "react";
import Weather from "./components/Weather";
import Currency from "./components/Currency";
import Quote from "./components/Quote";

function App() {
  const [tab, setTab] = useState("weather");

  return (
    <div style={{ textAlign: "center", marginTop: "40px", fontFamily: "Arial" }}>
      <h1>🌐 InfoHub</h1>
      <div>
        <button onClick={() => setTab("weather")}>Weather</button>
        <button onClick={() => setTab("currency")}>Currency</button>
        <button onClick={() => setTab("quote")}>Quote</button>
      </div>

      {tab === "weather" && <Weather />}
      {tab === "currency" && <Currency />}
      {tab === "quote" && <Quote />}
    </div>
  );
}

export default App;