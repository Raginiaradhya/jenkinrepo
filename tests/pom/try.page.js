export class LoginPage
{
   /**
    * @param {import ('playwright').Page} page
    */
   constructor(page)
   {
     this.page=page
     this.emailtxtbx=page.getByPlaceholder('Email')
     this.pwdtxtbx=page.getByPlaceholder('Password')
     this.loginbtn=page.getByRole('button',{name:'Login'})
   }
   async lgndtl(email,pwd)
   {
     await this.emailtxtbx.fill(email)
     await this.pwdtxtbx.fill(pwd)
     await this.loginbtn.click()
   }

}