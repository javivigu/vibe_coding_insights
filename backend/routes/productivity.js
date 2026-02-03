// Endpoint to fetch productivity data with optional filters

const express = require('express');
const router = express.Router();

const clamp = (value) => Math.max(0, Math.min(100, value));

router.get('/', (req, res) => {
  const developerType = req.query.developerType;
  const tool = req.query.tool;
  const year = Number(req.query.year);
  const data = req.seedData.productivity;

  const devTypeFactor = developerType === 'Junior'
    ? 0.9
    : developerType === 'Senior'
      ? 1.05
      : developerType === 'Non-developer'
        ? 0.85
        : 1;

  const toolFactor = tool === 'Traditional' ? 0.7 : 1;
  const yearFactor = year === 2023 ? 0.92 : year === 2024 ? 0.97 : 1;

  const productivityBySeniority = (developerType
    ? data.productivityBySeniority.filter((row) => row.type === developerType)
    : data.productivityBySeniority
  ).map((row) => ({
    ...row,
    percent: clamp(Math.round(row.percent * toolFactor * yearFactor))
  }));

  const speedByTask = data.speedByTask.map((row) => ({
    ...row,
    percent: clamp(Math.round(row.percent * toolFactor * yearFactor))
  }));

  const overallGains = data.overallGains.map((row) => ({
    ...row,
    value: clamp(Math.round(row.value * toolFactor * devTypeFactor * yearFactor))
  }));

  const codeShareBase = data.codeShare.percent;
  const codeShare = {
    ...data.codeShare,
    percent: clamp(Math.round(codeShareBase * yearFactor * (tool === 'Traditional' ? 0.6 : 1)))
  };

  const caveats = data.caveats.map((row) => ({
    ...row,
    percent: clamp(Math.round(row.percent * (tool === 'Traditional' ? 0.85 : 1)))
  }));

  const toolNote = tool
    ? `Viewing metrics for ${tool} workflow (mock toggle)`
    : null;

  res.json({
    productivityBySeniority,
    speedByTask,
    overallGains,
    codeShare,
    caveats,
    toolNote
  });
});

module.exports = router;
