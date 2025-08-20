import React from "react";

function formatHour(ts, tzOffset) {
  const date = new Date((ts + tzOffset) * 1000);
  const h = date.getUTCHours();
  const h12 = h % 12 || 12;
  const ampm = h < 12 ? "AM" : "PM";
  return `${h12}${ampm}`;
}

export default function HourlyForecast({ items = [], tzOffset = 0 }) {
  if (!items.length) return null;
  return (
    <div className="forecast-section">
      <h3>Next 24 hours</h3>
      <div className="scroll-row">
        {items.map((it, idx) => (
          <div key={idx} className="hour-card">
            <div className="muted">{formatHour(it.dt, tzOffset)}</div>
            <img
              alt={it.weather[0].description}
              src={`https://openweathermap.org/img/wn/${it.weather[0].icon}@2x.png`}
            />
            <div className="temp">{Math.round(it.main.temp)}°</div>
          </div>
        ))}
      </div>
    </div>
  );
}
