// API tests — Node's built-in runner and fetch, no extra packages.  Run: npm test
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/app');

let server;
let base;

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, resolve); // port 0 = any free port
  });
  base = `http://localhost:${server.address().port}/api`;
});

after(() => server.close());

const send = (method, path, body) =>
  fetch(base + path, {
    method,
    headers: body === undefined ? {} : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body),
  });

test('GET /posts lists newest first with pagination', async () => {
  const res = await send('GET', '/posts');
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.equal(data.posts[0].id, 3);
  assert.equal(data.pagination.page, 1);
});

test('GET /posts filters by author and rejects a bad sort', async () => {
  const data = await (await send('GET', '/posts?author=AMINA&sort=popular')).json();
  assert.deepEqual(data.posts.map((p) => p.id), [1, 3]);
  assert.equal((await send('GET', '/posts?sort=random')).status, 400);
});

test('GET /posts/:id — 200, 404, 400', async () => {
  assert.equal((await send('GET', '/posts/1')).status, 200);
  assert.equal((await send('GET', '/posts/999')).status, 404);
  assert.equal((await send('GET', '/posts/2abc')).status, 400);
});

test('POST creates with server-owned fields only', async () => {
  const res = await send('POST', '/posts', {
    title: 'Tested post',
    content: 'Created by the test suite.',
    author: 'brian',
    likes: 9999,
    id: 1,
  });
  assert.equal(res.status, 201);
  const post = await res.json();
  assert.equal(post.likes, 0);
  assert.notEqual(post.id, 1);
});

test('POST rejects missing fields, no body and broken JSON with 400', async () => {
  const missing = await send('POST', '/posts', { title: 'Hi' });
  assert.equal(missing.status, 400);
  assert.equal((await missing.json()).details.length, 3);
  assert.equal((await send('POST', '/posts')).status, 400);
  assert.equal((await send('POST', '/posts', '{ "title": ')).status, 400);
});

test('PUT updates only what was sent', async () => {
  const res = await send('PUT', '/posts/1', { title: 'Renamed title' });
  assert.equal(res.status, 200);
  const post = await res.json();
  assert.equal(post.title, 'Renamed title');
  assert.equal(post.content, 'Node.js runs JavaScript outside the browser.');
  assert.ok(post.updatedAt);
  assert.equal((await send('PUT', '/posts/1', {})).status, 400);
  assert.equal((await send('PUT', '/posts/999', { title: 'Nobody home' })).status, 404);
});

test('PATCH like, then DELETE -> 204 -> 404', async () => {
  const liked = await (await send('PATCH', '/posts/2/like')).json();
  assert.equal(liked.likes, 31);
  assert.equal((await send('DELETE', '/posts/2')).status, 204);
  assert.equal((await send('GET', '/posts/2')).status, 404);
  assert.equal((await send('DELETE', '/posts/2')).status, 404);
});

test('unknown route -> 404 JSON', async () => {
  const res = await send('GET', '/nothing');
  assert.equal(res.status, 404);
  assert.match((await res.json()).error, /Route not found/);
});
