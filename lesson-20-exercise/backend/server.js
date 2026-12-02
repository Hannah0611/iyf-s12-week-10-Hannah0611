// ============================================
// LESSON 20 — CLASS EXERCISE: CommunityHub API, full CRUD + middleware
// Week 10 · Tasks 20.1–20.4 · Mini-project: CommunityHub API (posts endpoint)
//
// This folder is the SKELETON: your Lesson 19 GET routes, moved into routes/ and
// controllers/. The lead merges it into the team repo's backend/ at the start of class.
// In class, you build it yourself in backend/exercises/{username}/lesson-20/
// (copy server.js, src/, tests/ and requests.http there; {username} = your GitHub username).
//   Run, from backend/:   node --watch exercises/{username}/lesson-20/server.js
//   Check progress:       node --test exercises/{username}/lesson-20/tests/
// After class, each owner ports their steps into the team's backend/ — one PR per owner.
//
//   STEP 1–2  posts CRUD          src/controllers/postsController.js, src/routes/posts.js
//   STEP 3    request logger      src/middleware/logger.js
//   STEP 4    validation          src/middleware/validate.js, src/routes/posts.js
//   STEP 5    404 + error handler src/middleware/errorHandler.js, src/app.js
//   STEP 6    environment vars    this file, .env, .env.example
//   STEP 7    commit, PR, review  (bottom of this file)
// ============================================

// STEP 6 — Environment variables (Task 20.4)
// dotenv is already in package.json (the skeleton PR installed it).
// TODO(class): make this the FIRST line of the file:
//     require('dotenv').config({ quiet: true });
//   (`quiet` stops dotenv 17+ printing a banner on every start.)
// TODO(class): create .env       -> PORT=3000 and NODE_ENV=development. Git-ignored: check with `git status`.
// TODO(class): create .env.example -> the same keys, safe values. This one IS committed.
// TODO(class): read NODE_ENV (default 'development') and print it in the listen message.

const app = require('./src/app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`CommunityHub API at http://localhost:${PORT}`);
});

// STEP 7 — Commit.
// In class (your exercise copy, your own branch):
//   git checkout -b exercises/{username}-lesson-20
//   git add backend/exercises/{username}/lesson-20/
//   git commit -m "Add: Lesson 20 CRUD API with middleware"
//   git push -u origin exercises/{username}-lesson-20      -> PR, teammate reviews, merges
// After class (the team deliverable, one branch per owner, off an up-to-date main):
//   git checkout main && git pull
//   git checkout -b feature/posts-crud          (or feature/middleware, feature/env-config)
//   ...port your steps into backend/src/ ...
//   git commit -m "Add: POST, PUT, DELETE and like endpoints for posts"
//   Open a PR. A teammate reviews it, runs `npm test` in backend/, and merges. Never merge your own.
//   Before the deadline: your Week 10 entry in CONTRIBUTORS.md, in your own PR.
