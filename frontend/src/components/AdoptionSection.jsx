import React from 'react';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import './chartSetup.js';
import FilterImpactPanel from './FilterImpactPanel.jsx';

// Component: AdoptionSection - Displays adoption growth and regional usage
export default function AdoptionSection({ id, data, filters }) {
  if (!data) return null;

  const lineData = {
    labels: data.globalOverTime.map((row) => row.year),
    datasets: [
      {
        label: 'Developers using AI coding tools (%)',
        data: data.globalOverTime.map((row) => row.percent),
        borderColor: '#0f766e',
        backgroundColor: 'rgba(15, 118, 110, 0.2)',
        fill: true,
        tension: 0.35
      }
    ]
  };

  const regionData = {
    labels: data.regions.map((row) => row.region),
    datasets: [
      {
        data: data.regions.map((row) => row.percent),
        backgroundColor: ['#f97316', '#0ea5e9', '#22c55e', '#eab308', '#a855f7']
      }
    ]
  };

  const usageData = {
    labels: data.developerUsage.map((row) => row.label),
    datasets: [
      {
        label: 'Usage rate (%)',
        data: data.developerUsage.map((row) => row.percent),
        backgroundColor: ['#fb7185', '#38bdf8']
      }
    ]
  };

  return (
    <section id={id} className="section">
      <div className="section-header">
        <div>
          <p className="eyebrow">Adoption</p>
          <h2>Vibe coding is now mainstream across regions and developer workflows.</h2>
        </div>
        <a className="back-to-menu" href="#home">
          Back to menu
        </a>
        <p className="section-note">
          Explore how adoption accelerates across years, regions, and day-to-day developer routines.
        </p>
      </div>
      {filters && (
        <div className="section-filters">
          <span className="chip">Year: {filters.year}</span>
          <span className="chip">Developer: {filters.developerType}</span>
          <span className="chip">Workflow: {filters.tool}</span>
        </div>
      )}

      {filters && (
        <div className="grid two-col impact-row">
          <FilterImpactPanel
            title="Filter impact"
            lines={[
              `Year ${filters.year} emphasizes adoption snapshots for that period.`,
              `${filters.tool} shifts regional usage and enterprise adoption intensity.`,
              `${filters.developerType} adjusts daily vs weekly usage weighting.`
            ]}
          />
          <div className="card">
            <h3>How to read</h3>
            <p className="muted">
              Hover over chart points for exact values. Use the filter bar to compare years or
              workflows and watch the callouts adjust in real time.
            </p>
          </div>
        </div>
      )}

      <div className="grid two-col">
        <div className="card">
          <h3>Global adoption over time</h3>
          <Line
            data={lineData}
            options={{
              responsive: true,
              plugins: { legend: { display: false } },
              animation: { duration: 800, easing: 'easeOutCubic' }
            }}
          />
        </div>
        <div className="card">
          <h3>Usage by region</h3>
          <Doughnut
            data={regionData}
            options={{ responsive: true, animation: { duration: 700, easing: 'easeOutQuart' } }}
          />
        </div>
      </div>

      <div className="grid two-col">
        <div className="card">
          <h3>Daily vs weekly usage</h3>
          <Bar
            data={usageData}
            options={{ responsive: true, animation: { duration: 500, easing: 'easeOutQuart' } }}
          />
        </div>
        <div className="card callout-grid">
          {data.callouts.map((callout) => (
            <div className="callout" key={callout.label}>
              <p className="callout-value">
                {callout.value}
                {callout.suffix}
              </p>
              <p className="callout-label">{callout.label}</p>
              <p className="callout-note">{callout.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
