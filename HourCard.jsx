import React from "react";
import { getAssetsFor } from "../services/assets";

export default function HourCard({ hour, unitSymbol }) {
  const assets = getAssetsFor(hour.icon);
  const time = hour.datetime || hour.datetimeEpoch ? (
    hour.datetime 
  ) : new Date(hour.datetimeEpoch * 1000).toLocaleTimeString([], { hour: "2-digit" });

  return (
    <div className="hour-card">
      <div className="small-muted">{time}</div>
      <div className="my-2">
        <img src={assets.icon} width="36" alt={hour.icon} />
      </div>
      <div style={{ fontWeight: 600 }}>{Math.round(hour.temp)}{unitSymbol}</div>
    </div>
  );
}
