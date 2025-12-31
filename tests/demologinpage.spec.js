import { test, expect } from '@playwright/test'
import { DemoLogin } from './pom/demologin.page'

    test('login', async({page})=>
    {
       

try{
 await page.goto('http://106.51.82.61:9007/')
       let logi= new DemoLogin(page)
       await logi.logindtl()

}


        catch (error) {
    console.log(" error occured " + error)
}
    })
    
