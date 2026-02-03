import React from 'react';

// Component: FilterPills - Shows active filters with tooltips
export default function FilterPills({ filters }) {
  if (!filters) return null;

  const pills = [
    {
      label: `Year: ${filters.year}`,
      tooltip: 'Year filter updates time-based metrics (adoption, market size, sentiment).'
    },
    {
      label: `Developer: ${filters.developerType}`,
      tooltip: 'Developer type adjusts productivity, learning, and QA stats.'
    },
    {
      label: `Workflow: ${filters.tool}`,
      tooltip: 'Workflow compares AI-assisted vs traditional baselines.'
    }
  ];

  return (
    <div className="filter-pills" aria-label="Active filters">
      {pills.map((pill) => (
        <span key={pill.label} className="chip">
          {pill.label}
          <span className="info" data-tooltip={pill.tooltip}>
            i
          </span>
        </span>
      ))}
    </div>
  );
}
