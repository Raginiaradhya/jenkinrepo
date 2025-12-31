import {test,expect} from '@playwright/test'
test('Listing out hotels in mumbai',async({page})=>
{
    await page.goto('https://www.makemytrip.com/')
    await page.locator('//span[@class="commonModal__close"]').click()
    await page.getByAltText('minimize').click()
    await page.getByText('Hotels').nth(0).click()
    await page.getByText('City, Property name or Location').click()
    await page.waitForSelector('//ul[@class="react-autosuggest__suggestions-list"]')
    await page.locator('//span[text()="Mumbai"]').click()
    const today=new Date()
    today.setDate(today.getDate() + 1)
    const todaydate=today.getDate()
   // await page.getByText(todaydate.toString(),{exact:true}).first().click()
   await page.locator('//div[@class="DayPicker-Day DayPicker-Day--start DayPicker-Day--selected"]').click()
  //await page.locator('//div[@class="DayPicker-Day DayPicker-Day--selected"]')
  await page.getByLabel('Wed Dec 17 2025').click()
  await page.getByRole('button',{name:'APPLY'}).click()
  //await page.getByRole('button',{name:'Search'}).click()
await page.click('//button[text()="Search"]');
 await page.waitForLoadState('load');

await page.waitForSelector('text=/\\d+k/i', { timeout: 20000 });
await page.getByTestId('cmCloseBtn').click()
await page.getByTestId('cmCloseBtn').click()
const hotelslist=await page.locator('//@class="wordBreak appendRight10"').all()
for(let list of hotelslist)
{
   let option= await list.textContent()
   console.log(option)
}

})