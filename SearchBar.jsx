import React from "react";

export default function SearchBar({ city, setCity, onSearch }) {
  return (
    <form onSubmit={onSearch} className="d-flex mb-3">
      <input
        type="text"
        className="form-control me-2"
        placeholder="Search city (e.g. Muktinath, Nepal)"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button className="btn btn-primary">Search</button>
    </form>
  );
}
