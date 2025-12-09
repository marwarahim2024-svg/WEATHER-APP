import React, { useState, useEffect } from "react";
import getWeather from "./services/weatherApi";
import { getAssetsFor } from "./services/assets";

import SearchBar from "./components/SearchBar";
import Sidebar from "./components/Sidebar";
import WeatherLayout from "./components/WeatherLayout";

export default function App() {
  const [city, setCity] = useState("Chittagong,Bangladesh"); 
  const [data, setData] = useState(null);
  const [unitGroup, setUnitGroup] = useState("metric"); 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const unitSymbol = unitGroup === "metric" ? "°C" : "°F";

  useEffect(() => {

    fetchCityWeather(city, unitGroup);
   }, []);

  async function fetchCityWeather(queryCity, unit) {
    if (!queryCity) return;
    setLoading(true);
    setError(null);
    const res = await getWeather(queryCity, unit);
    setLoading(false);
    if (res.error) {
      setError(res.message || "City not found");
      setData(null);
    } else {
      setData(res);
      setError(null);
    }
  }

  async function handleSearch(e) {
    e.preventDefault();
    await fetchCityWeather(city, unitGroup);
  }

  async function handleToggleUnit(newUnit) {
    if (newUnit === unitGroup) return;
    setUnitGroup(newUnit);
    await fetchCityWeather(city, newUnit);
  }

  return (
    <div className="container-fluid app-bg">
      <div className="row gx-4">
        <div className="col-lg-3">
          <div className="panel">
            <div className="p-3">
              <SearchBar city={city} setCity={setCity} onSearch={handleSearch} />
              <div className="d-flex gap-2 mb-3">
                <button
                  className={`btn ${unitGroup === "metric" ? "btn-dark" : "btn-outline-dark"}`}
                  onClick={() => handleToggleUnit("metric")}
                >
                  °C
                </button>
                <button
                  className={`btn ${unitGroup === "us" ? "btn-dark" : "btn-outline-dark"}`}
                  onClick={() => handleToggleUnit("us")}
                >
                  °F
                </button>
              </div>
            </div>

            <Sidebar data={data} unitSymbol={unitSymbol} />
          </div>
        </div>

        <div className="col-lg-9">
          <div className="panel">
            <div className="p-3">
              {loading && <div className="mb-3">Loading...</div>}
              {error && <div className="alert alert-danger">{error}</div>}

              <WeatherLayout data={data} unitSymbol={unitSymbol} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
