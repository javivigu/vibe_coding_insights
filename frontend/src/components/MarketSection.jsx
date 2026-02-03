import React from 'react';
import { Line, Bar } from 'react-chartjs-2';
import './chartSetup.js';
import FilterImpactPanel from './FilterImpactPanel.jsx';

// Component: MarketSection - Shows market growth and workforce trends
export default function MarketSection({ id, data, filters }) {
  if (!data) return null;

  const marketData = {
    labels: data.marketSize.map((row) => row.year),
    datasets: [
      {
        label: 'Market value (USD billions)',
        data: data.marketSize.map((row) => row.usd_billion),
        borderColor: '#f97316',
        backgroundColor: 'rgba(249, 115, 22, 0.2)',
        fill: true,
        tension: 0.3
      }
    ]
  };

  const industryData = {
    labels: data.industryAdoption.map((row) => row.industry),
    datasets: [
      {
        label: 'Adoption rate (%)',
        data: data.industryAdoption.map((row) => row.percent),
        backgroundColor: '#0f766e'
      }
    ]
  };

  return (
    <section id={id} className="section">
      <div className="section-header">
        <div>
          <p className="eyebrow">Market Impact</p>
          <h2>Vibe coding is reshaping budgets, industry adoption, and the developer workforce.</h2>
        </div>
        <a className="back-to-menu" href="#home">
          Back to menu
        </a>
        <p className="section-note">Market growth is steep while junior roles compress and new AI roles emerge.</p>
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
              `Year ${filters.year} selects the market size snapshot shown.`,
              `${filters.tool} adjusts adoption intensity by industry.`,
              `${filters.developerType} nudges workforce pressure indicators.`
            ]}
          />
          <div className="card">
            <h3>Context</h3>
            <p className="muted">
              The market panel blends growth projections with workforce shifts to show where demand
              is expanding fastest.
            </p>
          </div>
        </div>
      )}

      <div className="grid two-col">
        <div className="card">
          <h3>Market size and growth</h3>
          <Line data={marketData} options={{ responsive: true, animation: { duration: 800, easing: 'easeOutCubic' } }} />
        </div>
        <div className="card">
          <h3>Industry adoption rates</h3>
          <Bar
            data={industryData}
            options={{ responsive: true, indexAxis: 'y', animation: { duration: 500, easing: 'easeOutQuart' } }}
          />
        </div>
      </div>

      <div className="grid two-col">
        <div className="card">
          <h3>Workforce pressure points</h3>
          <div className="stat-grid">
            {data.workforce.map((stat) => (
              <div key={stat.label} className="stat-card">
                <p className="stat-value">{stat.percent}%</p>
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <h3>Emerging roles</h3>
          <div className="chip-grid">
            {data.newRoles.map((role) => (
              <span className="chip" key={role}>
                {role}
              </span>
            ))}
          </div>
          <p className="muted">
            Teams are adding oversight and integration roles to ensure AI-generated code meets
            production standards.
          </p>
        </div>
      </div>
    </section>
  );
}
