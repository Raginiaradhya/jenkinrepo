import {test,expect} from '@playwright/test'
import data from '../testdata/multiple.json'
import { LoginPage } from './pom/try.page'
for(let dt of data )
{


test('multiple users', async({page})=>
{
   let lgnpg=new LoginPage(page) 
   await page.goto('http://106.51.82.61:9007/')
   
        
 })
}