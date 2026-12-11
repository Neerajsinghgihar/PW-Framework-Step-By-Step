import { test, expect } from '../fixtures/pom/test-options';

test('User can create a new article', async ({ page, articlePage }) => {
    await page.goto(process.env.URL as string);

    const uniqueTitle = `My Article ${Date.now()}`; // Unique title taaki har baar naya bane
    await articlePage.writeArticle(uniqueTitle, 'Test About', 'Test Body');

    await articlePage.verifyArticlePublished(uniqueTitle);
});