import {test, expect} from '@playwright/test';

test.beforeEach(async ({page}) => {
  await page.route('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0', async route => {
    const response = 
    {
    "articles": [
        {
            "slug": "Hello World",
            "title": "Hello World",
            "description": "Hello World",
            "body": "Hello World",
            "tagList": [
                "Hello World"
            ],
            "createdAt": "2024-01-27T21:52:32.682Z",
            "updatedAt": "2024-01-27T21:52:32.682Z",
            "favorited": false,
            "favoritesCount": 1987,
            "author": {
                "username": "Test User",
                "bio": null,
                "image": "https://storage.googleapis.com/bondar-academy-visuals/Android.png",
                "following": false
            }
        },
      ],
    "articlesCount": 1
}
await route.fulfill({
  body: JSON.stringify(response),
});
});
});

test('API Test', async ({page}) => {
  await page.goto('https://conduit.bondaracademy.com/');
  await expect(page.locator('.navbar-brand')).toBeVisible();
  await expect(page.locator('.article-preview')).toHaveCount(1);
});




//the content within the before each needs to be in order of when it is to be executed