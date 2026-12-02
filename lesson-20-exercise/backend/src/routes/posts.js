// The map: method + path -> middleware -> controller. No logic lives here.
const express = require('express');
const posts = require('../controllers/postsController');
const { validateId, validatePost, validatePostUpdate } = require('../middleware/validate');
// STEP 4: also import validatePost and validatePostUpdate

const router = express.Router();

router.get('/', posts.getAllPosts);
router.get('/:id', validateId, posts.getPostById);
router.post('/', validatePost, posts.createPost);
router.put('/:id', validateId, validatePostUpdate, posts.updatePost);
router.delete('/:id', validateId, posts.deletePost);
router.patch('/:id/like', validateId, posts.likePost);

// TODO(class) STEP 1: POST   /         -> posts.createPost
// TODO(class) STEP 2: PUT    /:id      -> posts.updatePost   (validateId first)
// TODO(class) STEP 2: DELETE /:id      -> posts.deletePost   (validateId first)
// TODO(class) STEP 2: PATCH  /:id/like -> posts.likePost     (validateId first)
// TODO(class) STEP 4: put validatePost before createPost, validatePostUpdate before updatePost.
//   A route can take any number of middleware: router.put('/:id', a, b, handler)

module.exports = router;
