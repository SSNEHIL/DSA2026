const{test,expect}=require('@playwright/test');
const { count } = require('node:console');
test('My First Test',async function ({page})
{ 
    //expect(10).toBe(12);
    await page.goto("https://www.amazon.com",{delay:200});
     const continueBtn = page.getByRole('button', { name: /continue shopping/i });
  if (await continueBtn.isVisible().catch(() => false)) {
    await continueBtn.click();
  }
    await expect(page).toHaveURL(/amazon/);
    const catlog=await page.locator('#searchDropdownBox');
    await page.waitForTimeout(5000);
    const optioncat=await catlog.locator('option').allTextContents();
    for(const alltext of optioncat)
    {
    console.log("Total Catalog :", alltext);
    }
    await page.waitForTimeout(1000);
    expect(optioncat).toContain("Boys' Fashion");
});