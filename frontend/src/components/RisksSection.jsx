import React from 'react';
import { Doughnut, Bar } from 'react-chartjs-2';
import './chartSetup.js';
import FilterImpactPanel from './FilterImpactPanel.jsx';

// Component: RisksSection - Highlights security and maintenance risks
export default function RisksSection({ id, data, filters }) {
  if (!data) return null;

  const vulnData = {
    labels: data.vulnerabilities.map((row) => row.label),
    datasets: [
      {
        data: data.vulnerabilities.map((row) => row.percent),
        backgroundColor: ['#ef4444', '#e2e8f0']
      }
    ]
  };

  const qaData = {
    labels: data.qaPractices.map((row) => row.label),
    datasets: [
      {
        label: 'Share of teams (%)',
        data: data.qaPractices.map((row) => row.percent),
        backgroundColor: ['#f97316', '#22c55e', '#0ea5e9']
      }
    ]
  };

  return (
    <section id={id} className="section">
      <div className="section-header">
        <div>
          <p className="eyebrow">Risks & Case Studies</p>
          <h2>Security gaps, QA shortcuts, and technical debt remain major challenges.</h2>
        </div>
        <a className="back-to-menu" href="#home">
          Back to menu
        </a>
        <p className="section-note">
          Use the callouts and case studies below to understand where the biggest red flags appear.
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
              `${filters.tool} shifts vulnerability and QA distributions.`,
              `${filters.developerType} adjusts risk exposure assumptions.`,
              `Year ${filters.year} reflects tighter or looser risk baselines.`
            ]}
          />
          <div className="card">
            <h3>Interpretation</h3>
            <p className="muted">
              Risk metrics are weighted to show how process rigor changes the likelihood of issues
              in AI-generated codebases.
            </p>
          </div>
        </div>
      )}

      <div className="grid two-col">
        <div className="card warning">
          <h3>
            Vulnerabilities in AI-generated code
            <span
              className="info"
              data-tooltip="Studies find a significant share of AI-generated snippets contain security flaws."
            >
              i
            </span>
          </h3>
          <Doughnut
            data={vulnData}
            options={{ responsive: true, animation: { duration: 700, easing: 'easeOutQuart' } }}
          />
        </div>
        <div className="card">
          <h3>QA practices</h3>
          <Bar
            data={qaData}
            options={{ responsive: true, indexAxis: 'y', animation: { duration: 500, easing: 'easeOutQuart' } }}
          />
        </div>
      </div>

      <div className="grid two-col">
        <div className="card caution">
          <h3>Leadership concerns</h3>
          <p className="big-number">{data.leaderConcerns[0].percent}%</p>
          <p className="muted">of R&D leaders express security and privacy concerns.</p>
          <div className="callout-inline">{data.callouts[0].label}</div>
        </div>
        <div className="card">
          <h3>Risk stories</h3>
          <ul className="case-list">
            {data.caseStudies.map((story) => (
              <li key={story.title}>
                <strong>{story.title}:</strong> {story.summary}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
