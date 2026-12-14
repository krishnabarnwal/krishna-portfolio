import {test,expect, type Page} from '@playwright/test'
import {routes} from '../../src/content/portfolio'

function watch(page:Page){
  const errors:string[]=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())})
  return errors
}
for(const [width,height] of [[1440,950],[390,844],[320,740]] as const){
  test('home and navigation '+width,async({page})=>{
    const errors=watch(page)
    await page.setViewportSize({width,height})
    await page.goto('/')
    const title=page.getByRole('heading',{level:1})
    await page.waitForSelector('fieldset:enabled')
    await expect(title).toContainText('make decisions.')
    await expect(title).toBeInViewport()
    await page.evaluate(()=>document.fonts.ready)
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    await page.screenshot({path:'test-results/home-'+width+'.png',fullPage:true})
    await page.keyboard.press('Tab')
    await expect(page.getByText('Skip to content')).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.locator('main')).toBeFocused()
    await page.getByRole('button',{name:'Toggle color theme'}).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme','light')
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme','light')
    if(width<768){
      await page.locator('summary').click()
      await page.keyboard.press('Escape')
      await expect(page.locator('summary')).toBeFocused()
      await page.locator('summary').click()
    }
    await page.getByRole('link',{name:'Work',exact:true}).click()
    await expect(title).toHaveText('Work')
    await page.getByText('SentinelX AI',{exact:true}).click()
    await expect(title).toHaveText('SentinelX AI')
    await page.reload()
    await expect(page.getByText('Open simulated demo')).toBeVisible()
    await page.getByRole('link',{name:'Krishna home'}).click()
    await expect(title).toContainText('I build tools')
    await page.getByText('View My Work').click()
    await expect(page).toHaveURL(/#work$/)
    expect(errors).toEqual([])
  })
}
test('direct visits to every published route',async({page})=>{
  const errors=watch(page)
  for(const route of routes){
    const response=await page.goto(route)
    expect(response?.status()).toBe(200)
    await expect(page.locator('h1')).toBeVisible()
    await expect(page.locator('h1')).not.toHaveText(/couldn’t load|Page not found/)
  }
  expect(errors).toEqual([])
})
test('404 recovery and hidden journal',async({page})=>{
  const errors=watch(page)
  for(const path of ['/missing','/work/missing','/journal']){
    const response=await page.goto(path)
    expect(response?.status()).toBe(404)
    await expect(page.getByRole('heading',{name:'Page not found'})).toBeVisible()
    await page.getByRole('link',{name:'Home',exact:true}).click()
    await expect(page).toHaveURL('/')
    await expect(page.locator('h1')).toContainText('make decisions.')
  }
  expect(errors.filter(e=>!e.startsWith('404 ') && !e.includes('server responded with a status of 404'))).toEqual([])
})
test('server content without scripts',async({browser,baseURL})=>{
  const page=await browser.newPage({javaScriptEnabled:false,baseURL,viewport:{width:390,height:844}})
  await page.goto('/')
  await expect(page.locator('h1')).toBeVisible()
  await page.getByText('All projects').click()
  await expect(page.locator('h1')).toHaveText('Work')
  await page.close()
})
