// Endpoint to fetch education and labor insights data with optional filters

const express = require('express');
const router = express.Router();

const clamp = (value) => Math.max(0, Math.min(100, value));

router.get('/', (req, res) => {
  const year = Number(req.query.year);
  const developerType = req.query.developerType;
  const tool = req.query.tool;
  const data = req.seedData.education;

  // Keep full trend to show evolution over time.
  const sentiment = data.sentiment;

  const comprehensionShift =
    developerType === 'Junior' || developerType === 'Non-developer'
      ? { up: 5, down: 5 }
      : developerType === 'Senior'
        ? { up: -4, down: -4 }
        : { up: 0, down: 0 };

  const toolShift = tool === 'Traditional' ? -4 : 0;

  const noviceComprehension = data.noviceComprehension.map((row, index) => {
    const delta = index === 0 ? comprehensionShift.up : comprehensionShift.down;
    return {
      ...row,
      percent: clamp(Math.round(row.percent + delta + toolShift))
    };
  });

  const nonDeveloperUsage = data.nonDeveloperUsage.map((row) => ({
    ...row,
    percent:
      developerType === 'Non-developer'
        ? clamp(Math.round(row.percent + 7))
        : tool === 'Traditional'
          ? clamp(Math.round(row.percent - 6))
          : row.percent
  }));

  res.json({
    noviceComprehension,
    nonDeveloperUsage,
    nonDevBuilds: data.nonDevBuilds,
    sentiment
  });
});

module.exports = router;
