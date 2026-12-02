// STEP 3 — Request logger (Task 20.1, Day 4)
// Goal, one line per request:
//   2026-11-15T08:00:00.000Z GET /api/posts?sort=popular 200 3ms
//
// TODO(class): remember the start time:  const start = Date.now();
// TODO(class): the status isn't known yet when the request arrives. Log when the response
//   is done:  res.on('finish', () => { ... })  using req.method, req.originalUrl,
//   res.statusCode and Date.now() - start.
// TODO(class): then wire it into src/app.js.
const logger = (req, res, next) => {
   const start = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - start;
    console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl} ${res.statusCode} ${ms}ms`);
  }); 
  next(); // keep this. Without next() every request hangs, forever, with no error.
};

module.exports = logger;
