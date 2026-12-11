import { Page, expect } from '@playwright/test';

export class ArticlePage {
    // Page ko constructor mein initialize kiya
    constructor(private page: Page) {}

    // Locators (Elements kahan hain)
    get newArticleLink() { return this.page.getByRole('link', { name: 'New Article' }); }
    get titleInput() { return this.page.getByPlaceholder('Article Title'); }
    get aboutInput() { return this.page.getByPlaceholder("What's this article about?"); }
    get bodyInput() { return this.page.getByPlaceholder('Write your article (in markdown)'); }
    get publishBtn() { return this.page.getByRole('button', { name: 'Publish Article' }); }

    // Actions (Kya karna hai)
    async writeArticle(title: string, about: string, body: string) {
        await this.newArticleLink.click();
        await this.titleInput.fill(title);
        await this.aboutInput.fill(about);
        await this.bodyInput.fill(body);
        await this.publishBtn.click();
    }

    async verifyArticlePublished(title: string) {
        await expect(this.page.getByRole('heading', { name: title })).toBeVisible();
    }
}