import { test, expect, request as playwrightRequest, APIRequestContext} from '@playwright/test';

let apiRequest: APIRequestContext;

test.beforeAll(async () => {
    apiRequest = await playwrightRequest.newContext({
        baseURL: process.env.API_BASE_URL,
    })

});

test.afterAll(async () => {
    await apiRequest.dispose();
})

test('API Test Post', async () => {

    const response = await apiRequest.get('/posts/1');
    console.log(await response.json());

    await expect(response.status()).toBe(200);

    const body = await response.json();
    await expect(body.id).toBe(1);
    await expect(body.title).toBeDefined();

});

test('API Test Comment', async () => {

    const response = await apiRequest.get('/posts/1/comments');
    console.log(await response.json());

    const body = await response.json();
    const firstComment = body[0];
    await expect(firstComment.id).toBe(1)
    await expect(firstComment.name).toBe('id labore ex et quam laborum');
    await expect(firstComment.email).toBe('Eliseo@gardner.biz');

});

test('API Test post', async () => {

    const response = await apiRequest.post('/posts', {
        data: {
            title: 'foo',
            body: 'bar',
            userId: 1
        }

    });
    await expect(response.status()).toBe(201);
    console.log(await response.json());

    const body = await response.json();
    await expect(body.title).toBe('foo');
    await expect(body.body).toBe('bar');
    await expect(body.userId).toBe(1);

});