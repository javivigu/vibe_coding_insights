// Endpoint to fetch market impact data with optional filters

const express = require('express');
const router = express.Router();

const clamp = (value) => Math.max(0, Math.min(100, value));

router.get('/', (req, res) => {
  const year = Number(req.query.year);
  const developerType = req.query.developerType;
  const tool = req.query.tool;
  const data = req.seedData.market;

  // Keep full trend to show evolution over time.
  const marketSize = data.marketSize;

  const yearFactor = year === 2023 ? 0.9 : year === 2024 ? 0.96 : 1;
  const toolFactor = tool === 'Traditional' ? 0.85 : 1;
  const devTypeFactor = developerType === 'Junior' ? 1.08 : developerType === 'Senior' ? 0.98 : 1;

  const industryAdoption = data.industryAdoption.map((row) => ({
    ...row,
    percent: clamp(Math.round(row.percent * yearFactor * toolFactor))
  }));

  const workforce = data.workforce.map((row) => {
    const shift = row.label.includes('Junior') ? devTypeFactor : toolFactor;
    return {
      ...row,
      percent: clamp(Math.round(row.percent * yearFactor * shift))
    };
  });

  res.json({
    marketSize,
    industryAdoption,
    workforce,
    newRoles: data.newRoles
  });
});

module.exports = router;
