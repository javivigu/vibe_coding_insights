import React from 'react';

// Component: FilterImpactPanel - Side panel explaining how filters affect the section
export default function FilterImpactPanel({ title, lines }) {
  return (
    <div className="card impact-panel">
      <h3>{title}</h3>
      {lines.map((line) => (
        <p key={line} className="impact-line">
          {line}
        </p>
      ))}
    </div>
  );
}
