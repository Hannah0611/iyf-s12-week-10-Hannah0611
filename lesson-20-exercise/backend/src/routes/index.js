const express = require('express');
const postsRoutes = require('./posts');

const router = express.Router();

router.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

router.use('/posts', postsRoutes);
// Day 2 adds:  router.use('/users', require('./users'));

module.exports = router;
