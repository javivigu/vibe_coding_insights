// Endpoint to fetch adoption data with optional filters

const express = require('express');
const router = express.Router();

const clamp = (value) => Math.max(0, Math.min(100, value));

router.get('/', (req, res) => {
  const year = Number(req.query.year);
  const developerType = req.query.developerType;
  const tool = req.query.tool;
  const data = req.seedData.adoption;

  const yearFactor = year === 2023 ? 0.88 : year === 2024 ? 0.95 : 1;
  const toolFactor = tool === 'Traditional' ? 0.75 : 1;
  const devTypeFactor = developerType === 'Non-developer' ? 1.05 : developerType === 'Junior' ? 0.96 : 1;

  // Keep full trend to show evolution over time.
  const globalOverTime = data.globalOverTime;

  const regions = data.regions.map((row) => ({
    ...row,
    percent: clamp(Number((row.percent * yearFactor * toolFactor).toFixed(1)))
  }));

  const developerUsage = data.developerUsage.map((row) => ({
    ...row,
    percent: clamp(Math.round(row.percent * yearFactor * devTypeFactor * toolFactor))
  }));

  const callouts = data.callouts.map((row) => ({
    ...row,
    value: clamp(Math.round(row.value * yearFactor * toolFactor))
  }));

  res.json({
    globalOverTime,
    regions,
    developerUsage,
    callouts
  });
});

module.exports = router;
