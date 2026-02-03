// Backend server for Vibe Coding Insights Dashboard
// Provides mock data APIs based on seedData.json

const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const adoptionRoutes = require('./routes/adoption');
const productivityRoutes = require('./routes/productivity');
const marketRoutes = require('./routes/market');
const educationRoutes = require('./routes/education');
const risksRoutes = require('./routes/risks');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Load seed data once on startup (mock data for demo).
const seedPath = path.join(__dirname, 'data', 'seedData.json');
const seedData = JSON.parse(fs.readFileSync(seedPath, 'utf8'));

// Attach seed data to requests for route handlers.
app.use((req, res, next) => {
  req.seedData = seedData;
  next();
});

// API routes
app.use('/api/adoption', adoptionRoutes);
app.use('/api/productivity', productivityRoutes);
app.use('/api/market', marketRoutes);
app.use('/api/education', educationRoutes);
app.use('/api/risks', risksRoutes);

// Filter metadata for frontend controls
app.get('/api/filters', (req, res) => {
  res.json(seedData.filters);
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Vibe Coding Insights API running' });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
