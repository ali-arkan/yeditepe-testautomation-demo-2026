import { test, expect } from '@playwright/test';

const API = 'https://jsonplaceholder.typicode.com';

test('GET /todos/1 returns the todo', async ({ request }) => {
  const res = await request.get(`${API}/todos/1`);


  //console.log(await res.json());

  expect(res.status()).toBe(200);
  expect(await res.json()).toMatchObject({ id: 1, completed: false });
});

test('GET /todos/0 returns 404 for a missing todo', async ({ request }) => {
  const res = await request.get(`${API}/todos/0`);

  expect(res.status()).toBe(404);
});
