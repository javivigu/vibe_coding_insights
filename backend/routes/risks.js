// Endpoint to fetch risk and case study data with optional filters

const express = require('express');
const router = express.Router();

const clamp = (value) => Math.max(0, Math.min(100, value));

router.get('/', (req, res) => {
  const tool = req.query.tool;
  const year = Number(req.query.year);
  const developerType = req.query.developerType;
  const data = req.seedData.risks;

  const toolFactor = tool === 'Traditional' ? 0.6 : 1;
  const yearFactor = year === 2023 ? 1.05 : year === 2024 ? 1.02 : 1;
  const devTypeFactor = developerType === 'Junior' ? 1.08 : developerType === 'Senior' ? 0.95 : 1;

  const baseVulnerable = Math.round(data.vulnerabilities[0].percent * toolFactor * yearFactor * devTypeFactor);
  const vulnerabilities = [
    { ...data.vulnerabilities[0], percent: clamp(baseVulnerable) },
    { ...data.vulnerabilities[1], percent: clamp(100 - baseVulnerable) }
  ];

  const qaPractices = data.qaPractices.map((row) => {
    const adjustment =
      row.label === 'Skipped QA entirely' && developerType === 'Junior' ? 6 :
      row.label === 'Skipped QA entirely' && tool === 'Traditional' ? -10 : 0;
    return {
      ...row,
      percent: clamp(Math.round(row.percent + adjustment))
    };
  });

  const leaderConcerns = data.leaderConcerns.map((row) => ({
    ...row,
    percent: clamp(Math.round(row.percent * (tool === 'Traditional' ? 0.8 : 1)))
  }));

  res.json({
    vulnerabilities,
    qaPractices,
    leaderConcerns,
    caseStudies: data.caseStudies,
    callouts: data.callouts
  });
});

module.exports = router;
