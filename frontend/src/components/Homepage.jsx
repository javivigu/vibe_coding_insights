import React from 'react';

// Component: Homepage - Introduces vibe coding and key summary insights
export default function Homepage({ id, adoption, productivity }) {
  const headlineStats = [
    {
      label: 'AI-generated code share (2024)',
      value: productivity?.codeShare?.percent ?? 41,
      suffix: '%'
    },
    {
      label: 'Developers reporting higher productivity',
      value: productivity?.overallGains?.[0]?.value ?? 74,
      suffix: '%'
    },
    {
      label: 'US developers using AI tools daily',
      value: adoption?.developerUsage?.[0]?.percent ?? 92,
      suffix: '%'
    }
  ];

  return (
    <section id={id} className="section hero">
      <div className="hero-content">
        <div>
          <p className="eyebrow">What is vibe coding?</p>
          <h2>Natural-language prompts are becoming a default way to build software.</h2>
          <p>
            Vibe coding refers to using AI tools like GitHub Copilot or ChatGPT to generate code from
            natural language “vibes.” It lowers barriers for non-programmers and accelerates
            development, but introduces concerns about code quality, maintainability, and security.
          </p>
        </div>
        <div className="hero-banner">
          <div className="banner-inner">
            <h3>Key findings at a glance</h3>
            <ul>
              <li>AI-generated code is now a massive share of global output.</li>
              <li>Most developers report productivity gains, but debugging overheads persist.</li>
              <li>Enterprise adoption is broad while junior roles feel the pressure.</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="stat-grid">
        {headlineStats.map((stat) => (
          <div className="stat-card" key={stat.label}>
            <p className="stat-value">
              {stat.value}
              {stat.suffix}
            </p>
            <p className="stat-label">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
