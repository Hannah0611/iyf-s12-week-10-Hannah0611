// What each route does. Once STEP 4 is in, input is validated before it gets here.
const store = require('../data/store');

const findPost = (id) => store.posts.find((p) => p.id === id);

const sorters = {
  newest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  oldest: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
  popular: (a, b) => b.likes - a.likes,
};

// GIVEN (from Lesson 19) — GET /api/posts?author=&search=&sort=&page=&limit=
const getAllPosts = (req, res) => {
  const { author, search, sort = 'newest' } = req.query;

  let result = [...store.posts]; // copy — sort() mutates

  if (author) {
    result = result.filter((p) => p.author.toLowerCase() === author.toLowerCase());
  }
  if (search) {
    const term = search.toLowerCase();
    result = result.filter((p) => p.title.toLowerCase().includes(term));
  }

  if (!sorters[sort]) {
    return res.status(400).json({ error: 'sort must be newest, oldest or popular' });
  }
  result.sort(sorters[sort]);

  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 10);
  if (!Number.isInteger(page) || page < 1 || !Number.isInteger(limit) || limit < 1) {
    return res.status(400).json({ error: 'page and limit must be positive whole numbers' });
  }

  const start = (page - 1) * limit;
  res.json({
    posts: result.slice(start, start + limit),
    pagination: { page, limit, total: result.length, pages: Math.ceil(result.length / limit) },
  });
};

// GIVEN — GET /api/posts/:id. validateId already turned the param into req.postId.
const getPostById = (req, res) => {
  const post = findPost(req.postId);
  if (!post) {
    return res.status(404).json({ error: 'Post not found' });
  }
  res.json(post);
};

// STEP 1 — POST /api/posts -> 201 with the new post
// TODO(class): take title, content, author from req.body.
// TODO(class): build the post from THOSE NAMED FIELDS ONLY:
//   { id: store.nextId++, title, content, author, createdAt: <now, ISO string>, likes: 0 }
//   Never `{ ...req.body }` — a client could send { "id": 1, "likes": 9999 } and you'd store it.
// TODO(class): push it onto store.posts; respond 201 (Created) with the post.
const createPost = (req, res) => {
  const { title, content, author } = req.body || {};
  const post = {
    id: store.nextId++,
    title,
    content,
    author,
    createdAt: new Date().toISOString(),
    likes: 0
  };
  store.posts.push(post);
  res.status(201).json(post);
};

// STEP 2 — PUT /api/posts/:id -> 200 with the updated post
// TODO(class): find by req.postId; missing -> 404 { error: 'Post not found' }.
// TODO(class): change title and/or content — only the ones actually sent.
//   Use `if (title !== undefined)`, not `title || post.title`.
// TODO(class): set post.updatedAt to now; respond with the post.
const updatePost = (req, res) => {
  const post = findPost(req.postId);
  if (!post) return res.status(404).json({ error: 'Post not found' });
  const { title, content } = req.body || {};
  if (title !== undefined) post.title = title;
  if (content !== undefined) post.content = content;
  post.updatedAt = new Date().toISOString();
  res.json(post);
};

// STEP 2 — DELETE /api/posts/:id -> 204, no body
// TODO(class): findIndex by req.postId; -1 -> 404.
// TODO(class): splice it out; res.status(204).end()
const deletePost = (req, res) => {
  const i = store.posts.findIndex(p => p.id === req.postId);
  if (i === -1) return res.status(404).json({ error: 'Post not found' });
  store.posts.splice(i, 1);
  res.status(204).end();
};

// STEP 2 — PATCH /api/posts/:id/like -> 200, likes + 1
const likePost = (req, res) => {
  const post = findPost(req.postId);
  if (!post) return res.status(404).json({ error: 'Post not found' });
  post.likes += 1;
  res.json(post);
};

module.exports = { getAllPosts, getPostById, createPost, updatePost, deletePost, likePost };
