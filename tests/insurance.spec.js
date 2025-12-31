import {test,expect} from '@playwright/test'
test('Select Health Product',async({page})=>{

    await page.goto("https://app.joinditto.in/fq")
   
    const productCard = page.locator('div.mantine-Paper-root').nth(5)
    await expect(productCard).toBeVisible()
    await productCard.click()

    // Next option is 3 times so written for loop
    const nextBtn = page.getByRole('button', { name: 'Next' })
    for (let i = 0; i < 3; i++) {
        await expect(nextBtn).toBeEnabled()
        await nextBtn.click()
    }

    await page.getByRole('button', { name: 'Continue' }).click()

    const femaleOption = page.locator("(//div[contains(@class,'_memberGender_ivmca_18')][normalize-space()='Female'])[1]");
    await expect(femaleOption).toBeVisible()
    await femaleOption.click()
    await expect(femaleOption).toHaveClass(/memberGenderSelected/)
    await page.waitForTimeout(5000)
    await page.locator("(//button[@type='button'])[10]").click()
    await page.waitForTimeout(5000)
    //Enter the Age
    const ageInput = page.getByPlaceholder('Your age')
    await expect(ageInput).toBeVisible()
    await ageInput.fill('25')
    //Enter the Pincode
    const pincode= page.getByPlaceholder('Enter your pin code')
    await expect(pincode).toBeVisible()
    await pincode.fill('577501')
    //Select Next Step
    await page.locator("(//button[@type='submit'])[1]").click()
    await page.waitForTimeout(5000)
    //Capture the Cover amount
    const coveramount=await page.locator('div._coverChangeBox_1vgra_2').locator('span.mantine-Text-root')
    const amount = await coveramount.textContent()
    console.log(amount)

  






})