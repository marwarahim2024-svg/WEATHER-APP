import React from "react";
import { getAssetsFor } from "../services/assets";

export default function DayCard({ day, unitSymbol }) {
  const assets = getAssetsFor(day.icon);
  const weekday = new Date(day.datetimeEpoch * 1000).toLocaleDateString([], { weekday: "short" });

  return (
    <div className="day-card">
      <div className="small-muted">{weekday}</div>
      <div className="my-2">
        <img src={assets.icon} width="42" alt={day.icon} />
      </div>
      <div style={{ fontWeight: 600 }}>{Math.round(day.temp) || Math.round(day.tempmax)}{unitSymbol}</div>
    </div>
  );
}
