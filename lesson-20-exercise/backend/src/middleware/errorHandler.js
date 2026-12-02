// STEP 5 — 404 + error handler (Task 20.2). Both go LAST in app.js: notFound, then errorHandler.

// TODO(class): notFound(req, res) -> 404 { error: `Route not found: ${req.method} ${req.originalUrl}` }
const notFound = (req, res) => {
  res.status(404).json({ error: 'Route not found' });
};

// TODO(class): errorHandler — Express knows it's an error handler ONLY by its four parameters:
//     (err, req, res, next)    Leave out `next` and it never receives an error.
//   - status: err.statusCode || err.status || 500
//       (express.json() sets err.status = 400 on broken JSON; your own errors set statusCode)
//   - 500 or above: console.error(err.stack) for you, and send 'Internal Server Error' to the client.
//     Below 500: send err.message.  Never send the stack trace to the client.
//   - res.status(status).json({ error: message })
//
// Test it: send broken JSON with requests.http. Before this step Express answers with an
// HTML page; after it, JSON with a 400.

module.exports = { notFound };
