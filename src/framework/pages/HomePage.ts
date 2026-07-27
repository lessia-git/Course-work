import { Page } from 'playwright';

export class HomePage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async clickNavLink(label: string): Promise<void> {
    await this.page.getByRole('link', { name: label }).click();
  }

  heading(text: string) {
    return this.page.getByRole('heading', { name: text });
  }

  navLink(label: string) {
    return this.page.getByRole('link', { name: label });
  }
}
