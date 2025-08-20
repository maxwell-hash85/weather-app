import React from "react";

function formatDay(ts, tzOffset) {
  const date = new Date((ts + tzOffset) * 1000);
  return date.toLocaleDateString(undefined, { weekday: "short" });
}

export default function WeeklyForecast({ days = [], tzOffset = 0 }) {
  if (!days.length) return null;
  return (
    <div className="forecast-section">
      <h3>Next 7 days</h3>
      <div className="grid-7">
        {days.map((d, idx) => (
          <div key={idx} className="day-card">
            <div className="muted">{formatDay(d.dt, tzOffset)}</div>
            <img
              alt={d.weather[0].description}
              src={`https://openweathermap.org/img/wn/${d.weather[0].icon}@2x.png`}
            />
            <div className="temp">
              {Math.round(d.temp.max)}° / <span className="muted">{Math.round(d.temp.min)}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
