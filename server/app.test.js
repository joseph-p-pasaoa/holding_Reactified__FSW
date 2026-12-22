/*
Photo route tests | HOLDING: Reactified Web App
Needs the seeded database: psql -f ../database/holding_reactified_db.sql
*/


const assert = require('node:assert/strict');
const { once } = require('node:events');
const { after, before, describe, it } = require('node:test');

const app = require('./app');
const db = require('./helpers/db');
const handleError = require('./helpers/handleError');

const title = 'test photo';
const removeTestPhotos = () => db.none('DELETE FROM photos WHERE photo_title = $1', [title]);

let server;
let baseUrl;

const request = async (path, options) => {
  const response = await fetch(`${baseUrl}${path}`, options);
  const text = await response.text();
  return { status: response.status, text };
};

const addPhoto = (albumId, body) => request(`/photos/albums/${albumId}`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body)
});

before(async () => {
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await removeTestPhotos();
  server.close();
  await db.$pool.end();
});

describe('photo routes', () => {
  it('returns the photos of an album', async () => {
    const { status, text } = await request('/photos/albums/2');
    assert.equal(status, 200);
    assert.equal(JSON.parse(text).body.length, 2);
  });

  it('rejects an album id that is not a number', async () => {
    const { status } = await request('/photos/albums/abc');
    assert.equal(status, 400);
  });

  it('adds a photo and then deletes it', async () => {
    const added = await addPhoto(1, { title, photo_url: 'http://example.com/a.png' });
    assert.equal(JSON.parse(added.text).status, 'success');

    const { photo_id } = await db.one('SELECT photo_id FROM photos WHERE photo_title = $1', [title]);
    const deleted = await request(`/photos/${photo_id}`, { method: 'DELETE' });
    assert.equal(JSON.parse(deleted.text).message, 'photo has been deleted');
  });

  it('rejects a photo without a title or url', async () => {
    const { text } = await addPhoto(1, {});
    assert.equal(JSON.parse(text).status, 'fail');
  });

  it('hides internal error details', () => {
    const sent = {};
    const res = {
      headersSent: false,
      status: (code) => { sent.code = code; },
      json: (body) => { sent.body = body; }
    };
    handleError(new Error('relation "photos" does not exist'), {}, res);
    assert.equal(sent.code, 500);
    assert.equal(sent.body.message, '(back) error: something went wrong');
  });

  it('sends security headers', async () => {
    const response = await fetch(`${baseUrl}/nope`);
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
    assert.ok(response.headers.get('content-security-policy'));
    assert.equal(response.headers.get('x-powered-by'), null);
  });

  it('answers 404 for an unknown route', async () => {
    const { status } = await request('/nope');
    assert.equal(status, 404);
  });
});
