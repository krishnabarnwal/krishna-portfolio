import {test,expect} from '@playwright/test'
import {profile} from '../../src/content/portfolio'

test('release contact, results and internship record',async({page})=>{
  const response=await page.goto('/resume')
  const headers=response!.headers()
  expect(headers['x-frame-options']).toBe('DENY')
  expect(headers['permissions-policy']).toContain('camera=()')
  if(process.env.TEST_PRODUCTION)expect(headers['content-security-policy']).toContain("frame-ancestors 'none'")
  const main=page.locator('main')
  for(const text of [profile.target,'Completed','40 solved','self-reported','174 solved','1304','EXORA 2.0','OSCode Decode','krishnaaaaa005@gmail.com'])await expect(main).toContainText(text)
  expect(profile.events).toHaveLength(8)
  expect(profile.communities).toEqual(['ACES · Graphic Design Team'])
  await page.goto('/contact')
  await expect(page.locator('main a[href^="mailto:"]').first()).toHaveAttribute('href','mailto:'+profile.email)
})

test('direct experiment reload and history recover idle controls',async({page})=>{
  const errors:string[]=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto('/lab/algorithm-visualizer')
  const start=page.getByRole('button',{name:'Start',exact:true})
  await start.click()
  await page.reload()
  await expect(start).toBeEnabled()
  await page.goto('/contact')
  await page.goBack()
  await expect(start).toBeVisible()
  await page.goForward()
  await expect(page).toHaveURL(/contact$/)
  expect(errors).toEqual([])
})

test('slow connection, delayed and unavailable imagery preserve essential text',async({page})=>{
  test.setTimeout(150000)
  const session=await page.context().newCDPSession(page)
  await session.send('Network.enable')
  await session.send('Network.emulateNetworkConditions',{offline:false,latency:180,downloadThroughput:190000,uploadThroughput:80000})
  await session.send('Emulation.setCPUThrottlingRate',{rate:4})
  let failed=0
  await page.route('**/*',async route=>{
    if(route.request().resourceType()!=='image')return route.continue()
    await new Promise(resolve=>setTimeout(resolve,600))
    failed++
    await route.abort()
  })
  await page.goto('/',{waitUntil:'domcontentloaded',timeout:110000})
  await expect(page.locator('main h1')).toBeVisible()
  await expect.poll(()=>failed,{timeout:15000}).toBeGreaterThan(0)
  await expect(page.locator('main a[href="/work"]').first()).toBeVisible()
})
