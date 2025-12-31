import {test,expect} from '@playwright/test'
import path from 'path'
test('screenshot', async({page})=>
{
    await page.goto("https://testautomationpractice.blogspot.com/")
    //await page.screenshot({path:'screenshot/fullpage.png',fullPage:true})
    const timestamp = Date.now();
await page.screenshot({
  path: `screenshot/login_${timestamp}.png`
});

})