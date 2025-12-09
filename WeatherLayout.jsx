import React, { useState } from "react";
import HourCard from "./HourCard";
import DayCard from "./DayCard";
import HighlightCard from "./HighlightCard";

export default function WeatherLayout({ data, unitSymbol }) {
  const [tab, setTab] = useState("today"); 

  if (!data) return null;

  const today = data.days && data.days.length ? data.days[0] : null;
  const hours = today ? today.hours : [];
  const days = data.days || [];
  const current = data.currentConditions || {};

  return (
    <div className="main-panel panel">
      <div className="d-flex justify-content-between align-items-start mb-3">
        <div className="d-flex align-items-center gap-3">
          <button
            className={`btn btn-link p-0 ${tab === "today" ? "tab-active" : ""}`}
            onClick={() => setTab("today")}
            aria-pressed={tab === "today"}
          >
            <strong>Today</strong>
          </button>

          <button
            className={`btn btn-link p-0 ${tab === "weekly" ? "tab-active" : ""}`}
            onClick={() => setTab("weekly")}
            aria-pressed={tab === "weekly"}
          >
            <strong>Weekly</strong>
          </button>
        </div>
      </div>
      {tab === "today" && (
        <>
          <div className="mb-4">
            <div className="d-flex flex-wrap gap-3">
              {hours.slice(0, 24).map((h, i) => (
                <HourCard key={i} hour={h} unitSymbol={unitSymbol} />
              ))}
            </div>
          </div>
        </>
      )}
      {tab === "week" && (
        <>
          <div className="mb-4">
            <div className="d-flex gap-3 flex-wrap">
              {days.slice(0, 7).map((d, i) => (
                <DayCard key={i} day={d} unitSymbol={unitSymbol} />
              ))}
            </div>
          </div>
        </>
      )}
      <h5 className="mb-3">Today's Highlights</h5>
      <div className="row g-3">
        <div className="col-md-4">
          <HighlightCard
            title="UV Index"
            value={current.uvindex ?? "-"}
            note={current.uvindex > 6 ? "High" : "Moderate"}
          />
        </div>
        <div className="col-md-4">
          <HighlightCard
            title="Wind Status"
            value={`${current.windspeed ?? "-"} ${current.winddir ? "km/h" : ""}`}
            note={`Direction: ${current.winddir ?? "-"}`}
          />
        </div>
        <div className="col-md-4">
          <HighlightCard
            title="Sunrise & Sunset"
            value={`${current.sunrise ?? "-"} / ${current.sunset ?? "-"}`}
          />
        </div>

        <div className="col-md-4">
          <HighlightCard
            title="Humidity"
            value={`${current.humidity ?? "-"}%`}
            note={current.humidity > 70 ? "High" : ""}
          />
        </div>
        <div className="col-md-4">
          <HighlightCard
            title="Visibility"
            value={`${current.visibility ?? "-"} m`}
            note={current.visibility > 10000 ? "Very Clear" : ""}
          />
        </div>
        <div className="col-md-4">
          <HighlightCard
            title="Feels Like"
            value={`${current.feelslike ?? "-"}${unitSymbol}`}
            note={current.conditions ?? ""}
          />
        </div>
      </div>
    </div>
  );
}
