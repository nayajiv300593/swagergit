import {test,expect} from '@playwright/test'

test('saucecode login',async({page})=>{


console.log('Base URL:', process.env.BASE_URL);
  await page.goto('/');

  console.log('USERNAME:', process.env.SAUCE_USERNAME);
  console.log('USERNAME:', process.env.SAUCE_PASSWORD);
  
  await page.getByPlaceholder('Username').fill(process.env.SAUCE_USERNAME!);
  await page.getByPlaceholder('Password').fill(process.env.SAUCE_PASSWORD!);
  await page.locator('#login-button').click();
  
  await expect(page.locator('[data-test="title"]')).toBeVisible();


});

test('visibility of login button',async({page})=>{
  await page.goto('/');
  await expect(page.locator('#login-button')).toBeVisible();

});


test('visibility of username and password feild',async({page})=>{
  await page.goto('/');
  await expect(page.getByPlaceholder('Username')).toBeVisible();
  await expect(page.getByPlaceholder('Password')).toBeVisible();
// finish
});
