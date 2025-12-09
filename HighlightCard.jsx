import React from "react";

export default function HighlightCard({ title, value, note }) {
  return (
    <div className="highlight-card">
      <div className="small-muted">{title}</div>
      <div style={{ fontSize: 20, fontWeight: 600, marginTop: 8 }}>{value}</div>
      {note && <div className="small-muted mt-2">{note}</div>}
    </div>
  );
}
