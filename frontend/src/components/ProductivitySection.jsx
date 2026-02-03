import React from 'react';
import { Bar, Doughnut } from 'react-chartjs-2';
import './chartSetup.js';
import FilterImpactPanel from './FilterImpactPanel.jsx';

// Component: ProductivitySection - Shows productivity gains and speed improvements
export default function ProductivitySection({ id, data, filters }) {
  if (!data) return null;

  const seniorityData = {
    labels: data.productivityBySeniority.map((row) => row.type),
    datasets: [
      {
        label: 'Productivity gain (%)',
        data: data.productivityBySeniority.map((row) => row.percent),
        backgroundColor: ['#14b8a6', '#22c55e', '#0ea5e9']
      }
    ]
  };

  const speedData = {
    labels: data.speedByTask.map((row) => row.task),
    datasets: [
      {
        label: 'Speed improvement (%)',
        data: data.speedByTask.map((row) => row.percent),
        backgroundColor: ['#f97316', '#fb7185', '#a855f7']
      }
    ]
  };

  const codeShareData = {
    labels: ['AI-generated', 'Human-written'],
    datasets: [
      {
        data: [data.codeShare.percent, 100 - data.codeShare.percent],
        backgroundColor: ['#0ea5e9', '#e2e8f0']
      }
    ]
  };

  return (
    <section id={id} className="section">
      <div className="section-header">
        <div>
          <p className="eyebrow">Productivity</p>
          <h2>AI assistance boosts output, especially for routine work, but comes with overhead.</h2>
        </div>
        <a className="back-to-menu" href="#home">
          Back to menu
        </a>
        {data.toolNote && <span className="chip">{data.toolNote}</span>}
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
              `${filters.tool} updates speed gains and overall productivity deltas.`,
              `${filters.developerType} changes seniority-based productivity bars.`,
              `Year ${filters.year} tweaks code-share and debugging caveats.`
            ]}
          />
          <div className="card">
            <h3>What to compare</h3>
            <p className="muted">
              Toggle workflows to see how much of the productivity lift is attributable to AI
              assistance versus traditional coding.
            </p>
          </div>
        </div>
      )}

      <div className="grid two-col">
        <div className="card">
          <h3>Productivity gains by seniority</h3>
          <Bar
            data={seniorityData}
            options={{ responsive: true, animation: { duration: 500, easing: 'easeOutQuart' } }}
          />
        </div>
        <div className="card">
          <h3>Speed improvements by task type</h3>
          <Bar data={speedData} options={{ responsive: true, animation: { duration: 500, easing: 'easeOutQuart' } }} />
        </div>
      </div>

      <div className="grid three-col">
        {data.overallGains.map((gain) => (
          <div className="stat-card" key={gain.metric}>
            <p className="stat-value">
              {gain.value}
              {gain.unit}
            </p>
            <p className="stat-label">{gain.metric}</p>
          </div>
        ))}
        <div className="stat-card">
          <p className="stat-value">{data.codeShare.percent}%</p>
          <p className="stat-label">Global code share (2024)</p>
          <p className="stat-footnote">≈ {data.codeShare.lines_billion}B lines of code</p>
        </div>
      </div>

      <div className="grid two-col">
        <div className="card">
          <h3>AI code share of total output</h3>
          <Doughnut
            data={codeShareData}
            options={{ responsive: true, animation: { duration: 700, easing: 'easeOutQuart' } }}
          />
        </div>
        <div className="card caution">
          <h3>
            Debugging overhead
            <span className="info" data-tooltip="Many developers report spending more time verifying AI code than writing from scratch.">i</span>
          </h3>
          <p className="big-number">{data.caveats[0].percent}%</p>
          <p className="muted">Say debugging AI-generated code took longer at least once.</p>
        </div>
      </div>
    </section>
  );
}
