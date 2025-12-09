import React from "react";
import { getAssetsFor } from "../services/assets";

export default function Sidebar({ data, unitSymbol }) {
  if (!data) {
    return (
      <div className="sidebar panel">
        <div className="small-muted">Search a city to show weather</div>
      </div>
    );
  }

  const current = data.currentConditions;
  const assets = getAssetsFor(current.icon);

  return (
    <div
      className="sidebar panel bg-cover"
      style={{ backgroundImage: `url(${assets.bg})` }}
    >
      <div className="d-flex flex-column h-100 justify-content-between" style={{ minHeight: 420 }}>
        <div>
          <div className="mb-3">
            <img src={assets.icon} width="82" alt="icon" />
          </div>

          <div className="temp-large text-dark">
            {Math.round(current.temp)}<span style={{ fontSize: 22 }}>{unitSymbol}</span>
          </div>
          <div className="small-muted mt-1">{new Date().toLocaleString([], { weekday: "long", hour: "2-digit", minute: "2-digit" })}</div>

          <hr />

          <div className="small-muted"> {current.conditions} </div>
          <div className="small-muted">Precip: {current.precip ? `${current.precip} mm` : "0"}</div>
        </div>

        <div className="small-muted">
          <div>{data.address}</div>
        </div>
      </div>
    </div>
  );
}
