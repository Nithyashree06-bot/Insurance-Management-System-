import { test } from '@playwright/test';
import { InsuranceSystem } from "../../Support/pages/InsuranceSystem";

test('Policy Quote Positive Test', async ({ page }) => {

    const insurance = new InsuranceSystem(page);

    await insurance.openApp();
    await insurance.enterName("Nithyashree");
    await insurance.selectPolicy("Life");
    await insurance.enterAge("25");
    await insurance.clickGetQuote();
    await insurance.verifyQuote();
});
test('Claim Request Positive Test', async ({ page }) => {

    const insurance = new InsuranceSystem(page);

    await insurance.openApp();

    await insurance.enterPolicyId("123");
    await insurance.enterClaimAmount("50000");
    await insurance.clickSubmitClaim();
    await insurance.verifyClaim();
});