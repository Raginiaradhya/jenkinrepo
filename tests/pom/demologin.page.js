export class DemoLogin
{
    /**
     * @param {import ('playwright').Page} page
     */
    constructor(page)
    {
        this.page=page
        this.email='input[id="email"]'
        this.pwd='input[id="password"]'
        this.login='button[type="submit"]'
    }
    async logindtl()
    {
        await this.page.locator(this.email).fill("kushi@gmail.com");
        //await this.email.fill("kushi@gmail.com")
      await this.page.locator(this.pwd).fill("kushi@143")
        await this.page.locator(this.login).click()
    }
}