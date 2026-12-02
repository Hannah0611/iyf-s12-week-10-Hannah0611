// Builds the app. No listen() here, so tests can start it on any port.
const express = require('express');
const routes = require('./routes');
const logger = require('./middleware/logger');
// STEP 5: const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

// 1. Middleware that runs on every request - order matters, top to bottom.
app.use(logger);
app.use(express.json()); // fills req.body from a JSON request body
//  broken JSON is still logged. (Try it below and see.)
// 2. Routes
app.get('/', (req, res) => {
  res.send('Welcome to CommunityHub API');
});
app.use('/api', routes);

// 3. TODO(class) STEP 5: replace this inline 404 with notFound, then add errorHandler.
//   Both go LAST, in that order: no route matched -> notFound; something threw -> errorHandler.
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

module.exports = app;
