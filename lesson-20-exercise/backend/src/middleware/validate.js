// Validation middleware: reject bad input with 400 before a controller ever sees it.

// Express 5: req.body is undefined when the request has no JSON body. `?? {}` keeps
// destructuring from throwing a TypeError (which would be a 500, not a 400).
const bodyOf = (req) => req.body ?? {};

const isText = (value, min = 1) => typeof value === 'string' && value.trim().length >= min;

// GIVEN — the worked example. Read it before writing the two below.
// /:id must be a positive whole number. Stored on req so controllers don't re-parse it.
const validateId = (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: 'Post id must be a positive whole number' });
  } // `return` — stop here. A middleware either responds OR calls next(), never both.
  req.postId = id;
  next();
};

// STEP 4 — POST: all three fields required (Task 20.2, Exercise 2)
// TODO(class): const { title, content, author } = bodyOf(req);  collect messages in `details`:
//   title   — text, at least 3 characters  -> 'title must be at least 3 characters'
//   content — text, at least 10 characters -> 'content must be at least 10 characters'
//   author  — text, not empty              -> 'author is required'
// TODO(class): any messages -> 400 { error: 'Validation failed', details }. Otherwise next().
const validatePost = (req, res, next) => {
  const { title, content, author } = bodyOf(req);
  const details = [];
  if (!isText(title, 3)) details.push('title must be at least 3 characters');
  if (!isText(content, 10)) details.push('content must be at least 10 characters');
  if (!isText(author)) details.push('author is required');
  if (details.length) return res.status(400).json({ error: 'Validation failed', details });
  next();
};

// STEP 4 — PUT: at least one of title/content; whatever IS sent must be valid.
// TODO(class): neither sent -> 'send title and/or content'
// TODO(class): same length rules as above, but only for fields that are not undefined.
const validatePostUpdate = (req, res, next) => {
  const { title, content } = bodyOf(req);
  const details = [];
  if (title === undefined && content === undefined) details.push('send title and/or content');
  if (title !== undefined && !isText(title, 3)) details.push('title must be at least 3 characters');
  if (content !== undefined && !isText(content, 10)) details.push('content must be at least 10 characters');
  if (details.length) return res.status(400).json({ error: 'Validation failed', details });
  next();
};

module.exports = { validateId, validatePost, validatePostUpdate };
