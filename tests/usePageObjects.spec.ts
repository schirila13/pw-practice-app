import {test, expect} from '@playwright/test'
import { pageManager } from '../page-objects/pageManager'
import { NavigationPage } from '../page-objects/navigationPage' 
import { FormLayoutsPage } from '../page-objects/formLayoutsPage'
import { DatePickerPage } from '../page-objects/datepickerPage'
import {faker}  from '@faker-js/faker'

test.beforeEach(async({page}) =>{
    await page.goto('http://localhost:4200/')
})

test('navigate to form page', async ({page})=> {
    const pm = new pageManager(page)
    await pm.navigateTo().formLayoutsPage()
    await pm.navigateTo().datepickerPage()
    await pm.navigateTo().smartTablePage()
    await pm.navigateTo().toastrPage()
    await pm.navigateTo().tooltipPage()
})
test('parametrized methods', async({page})=>{
    const pm = new pageManager(page)
    const randomFullName = faker.person.fullName()
    const randomEmail = `${randomFullName.replace(' ','')}${faker.number.int(1000)}@test.com`

    await pm.navigateTo().formLayoutsPage()
    await pm.onFormLayoutsPage().submitUsingTheGridFormWithCredentialAndSelectOption('test@test.com','Welcome123','Option 2')
    await pm.onFormLayoutsPage().submitInLineFormWithNameEmail(randomFullName, randomEmail,true)

    //await pm.navigateTo().datepickerPage()
    //await pm.onDatePickerPage().selectCommonDatePickerDateFromToday(10)
    // await pm.onDatePickerPage().selectDatepickerWithRangeFromToday(2, 10)
})

