import React from 'react';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import './chartSetup.js';
import FilterImpactPanel from './FilterImpactPanel.jsx';

// Component: EducationSection - Shows learning impact and developer sentiment
export default function EducationSection({ id, data, filters }) {
  if (!data) return null;

  const comprehensionData = {
    labels: data.noviceComprehension.map((row) => row.label),
    datasets: [
      {
        label: 'Percent',
        data: data.noviceComprehension.map((row) => row.percent),
        backgroundColor: ['#f59e0b', '#fb7185']
      }
    ]
  };

  const nonDevBuilds = {
    labels: data.nonDevBuilds.map((row) => row.label),
    datasets: [
      {
        data: data.nonDevBuilds.map((row) => row.percent),
        backgroundColor: ['#0ea5e9', '#22c55e', '#a855f7']
      }
    ]
  };

  const sentimentData = {
    labels: data.sentiment.map((row) => row.year),
    datasets: [
      {
        label: 'Developers who do not see AI as a job threat (%)',
        data: data.sentiment.map((row) => row.percent),
        borderColor: '#14b8a6',
        backgroundColor: 'rgba(20, 184, 166, 0.2)',
        fill: true,
        tension: 0.3
      }
    ]
  };

  return (
    <section id={id} className="section">
      <div className="section-header">
        <div>
          <p className="eyebrow">Education & Labor</p>
          <h2>Learning gains, skills gaps, and shifting attitudes around AI-assisted coding.</h2>
        </div>
        <a className="back-to-menu" href="#home">
          Back to menu
        </a>
        <p className="section-note">
          Vibe coding democratizes creation, but novices can struggle to understand what they ship.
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
              `${filters.developerType} changes comprehension and risk metrics.`,
              `${filters.tool} lowers non-developer participation in traditional mode.`,
              `Year ${filters.year} tunes sentiment trends to that survey cycle.`
            ]}
          />
          <div className="card">
            <h3>How to use</h3>
            <p className="muted">
              Compare developer types to see how learning and comprehension outcomes diverge across
              seniority levels.
            </p>
          </div>
        </div>
      )}

      <div className="grid two-col">
        <div className="card">
          <h3>Novice comprehension & risk</h3>
          <Bar
            data={comprehensionData}
            options={{ responsive: true, indexAxis: 'y', animation: { duration: 500, easing: 'easeOutQuart' } }}
          />
        </div>
        <div className="card">
          <h3>What non-developers build</h3>
          <Doughnut
            data={nonDevBuilds}
            options={{ responsive: true, animation: { duration: 700, easing: 'easeOutQuart' } }}
          />
        </div>
      </div>

      <div className="grid two-col">
        <div className="card">
          <h3>Non-developer participation</h3>
          <p className="big-number">{data.nonDeveloperUsage[0].percent}%</p>
          <p className="muted">of vibe coding users are non-developers building product ideas.</p>
        </div>
        <div className="card">
          <h3>Career sentiment shift</h3>
          <Line
            data={sentimentData}
            options={{ responsive: true, animation: { duration: 800, easing: 'easeOutCubic' } }}
          />
        </div>
      </div>
    </section>
  );
}
