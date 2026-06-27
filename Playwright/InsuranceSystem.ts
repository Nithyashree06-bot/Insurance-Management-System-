import { Page, expect } from "@playwright/test";

export class InsuranceSystem {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Open application
    async openApp() {
        await this.page.goto('file:///E:/Dummy%20Insurance%20demo/insurance-demo.html');
    }

    // Policy Quote actions
    async enterName(name: string) {
        await this.page.getByRole('textbox').first().fill(name);
    }

    async selectPolicy(type: string) {
        await this.page.getByRole('combobox').selectOption(type);
    }

    async enterAge(age: string) {
        await this.page.getByRole('spinbutton').first().fill(age);
    }

    async clickGetQuote() {
        await this.page.getByRole('button', { name: 'Get Quote' }).click();
    }

    async verifyQuote() {
        await expect(this.page.getByText('Policy Quote Generated:')).toBeVisible();
    }

    // Claim actions
    async enterPolicyId(id: string) {
        await this.page.getByRole('textbox').nth(1).fill(id);
    }

    async enterClaimAmount(amount: string) {
        await this.page.getByRole('spinbutton').nth(1).fill(amount);
    }

    async clickSubmitClaim() {
        await this.page.getByRole('button', { name: 'Submit Claim' }).click();
    }

    async verifyClaim() {
        await expect(this.page.getByText('Claim Submitted Successfully')).toBeVisible();
    }
}