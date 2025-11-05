import { useEffect, useState } from "react";

function Weather() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3001/api/weather")
      .then(res => res.json())
      .then(setData);
  }, []);

  if (!data) return <p>Loading weather...</p>;

  return (
    <div>
      <h2>☁️ Weather</h2>
      <p>City: {data.city}</p>
      <p>Temperature: {data.temp} °C</p>
      <p>Condition: {data.condition}</p>
    </div>
  );
}

export default Weather;