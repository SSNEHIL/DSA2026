const { test, expect } = require('@playwright/test');
test('Launch Amazon Page',async function({page}) {
     await page.goto("https://www.amazon.in/",{delay:200});
     await expect(page).toHaveTitle('/amazon/');
});