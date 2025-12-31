import{test,expect} from '@playwright/test'
import path from 'path'

test('upload',async({page})=>
{
    await page.goto("https://testautomationpractice.blogspot.com/")
    console.log(__dirname);
    await page.locator('#singleFileInput').setInputFiles(path.join(__dirname,'../S.docx'))
   await page.getByRole('button',{name:"Upload Single File"}).click()

   console.log(await page.locator("#singleFileInput").textContent());
   // page.locator("singleFileInput").textContent()

    
})

test('upload multiple file',async({page})=>
{
    await page.goto("https://testautomationpractice.blogspot.com/")
    console.log(__dirname);
    await page.locator('#multipleFilesInput').setInputFiles([
        path.join(__dirname,'../S.docx'),
        path.join(__dirname,'../b.docx')]
    );
    await page.getByRole('button',{name:"Upload Single File"}).click()
    await page.getByRole('button', {name:"Upload Multiple Files"}).click()

    
})
test('download',async({page})=>
{
    await page.goto('https://demoapps.qspiders.com/ui/download?sublist=0')
    const customfolder="C:\Users\Ragini\Desktop\Playwright-Project\download"
    const customfile='myfile.pdf'
    const fullpath= customfolder+customfile
    //await page.goto('https://demoapps.qspiders.com/ui/download?sublist=0')
    await page.getByPlaceholder('Enter text here').fill('download the file')
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.locator('#downloadButton').click()
    ])
    await download.saveAs(fullpath)
})

