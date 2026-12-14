import {test,expect} from '@playwright/test'

const slugs=['sentinelx-ai','autora','bhumi-raksha','studentos']
const folder=process.env.TEST_PRODUCTION?'cases':'devcases'
test.use({contextOptions:{reducedMotion:'reduce'}})

test('collection, media, anchors and diagrams at six widths in both themes',async({page})=>{
  test.setTimeout(240000)
  const errors:string[]=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
  for(const slug of ['work',...slugs]){
    await page.goto(slug==='work'?'/work':'/work/'+slug)
    await expect(page.locator('h1')).toBeVisible()
    if(slug!=='work'){
      await expect(page.locator('#system ol li')).toHaveCount(slug==='autora'?6:4)
      for(const a of await page.locator('aside nav a').all()){
        await expect(page.locator((await a.getAttribute('href'))!)).toHaveCount(1)
      }
    }
    await page.evaluate(async()=>{
      await document.fonts.ready
      for(const img of Array.from(document.images)){
        if(img.closest('dialog'))continue
        img.scrollIntoView({block:'center'})
        await img.decode()
      }
      window.scrollTo(0,0)
    })
    for(const colorScheme of ['dark','light'] as const){
      await page.emulateMedia({colorScheme,reducedMotion:'reduce'})
      for(const width of [320,390,768,1024,1440,1920]){
        await page.setViewportSize({width,height:width<768?844:960})
        expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
        if(width===390||width===1440){
          await page.waitForTimeout(450)
          await page.screenshot({path:'test-results/'+folder+'/'+slug+'-'+colorScheme+'-'+width+'.jpg',fullPage:true,quality:88})
        }
      }
    }
  }
  expect(errors).toEqual([])
})

test('adjacent project loop, gallery keyboard and focus',async({page})=>{
  await page.goto('/work')
  await page.getByRole('link',{name:'SentinelX AI',exact:true}).click()
  const trigger=page.getByRole('link',{name:/^Enlarge/}).first()
  await trigger.focus()
  await page.keyboard.press('Enter')
  const viewer=page.getByRole('dialog')
  await expect(viewer).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(viewer).toContainText('2 / 3')
  await viewer.getByText('Next image').click()
  await expect(viewer).toContainText('3 / 3')
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  const nav=page.getByRole('navigation',{name:'Adjacent projects'})
  for(const slug of [...slugs.slice(1),slugs[0]]){
    await nav.getByText('Next',{exact:true}).click()
    await expect(page).toHaveURL('/work/'+slug)
  }
  await nav.getByText('Previous',{exact:true}).click()
  await expect(page).toHaveURL('/work/studentos')
  await page.getByText('All projects',{exact:true}).click()
  await expect(page).toHaveURL('/work')
})

test('mobile touch and keyboard simulations',async({browser,baseURL})=>{
  const page=await browser.newPage({baseURL,hasTouch:true,viewport:{width:320,height:740},reducedMotion:'reduce'})
  for(const slug of slugs.slice(0,3)){
    await page.goto('/work/'+slug)
    if(slug==='sentinelx-ai'){
      await page.getByRole('link',{name:/^Enlarge/}).first().tap()
      await page.getByRole('button',{name:'Close viewer'}).tap()
    }
    await page.getByText('Try simulation').tap()
    const output=page.locator('output')
    if(slug==='sentinelx-ai'){
      await page.getByRole('button',{name:'Archive'}).tap()
      await expect(output).toContainText('Backup storage')
    }else if(slug==='autora'){
      await page.getByText('Run cycle',{exact:true}).tap()
      await expect(output).toContainText('Skip this cycle')
      await page.getByRole('button',{name:'Reset',exact:true}).tap()
      await expect(output).toContainText('Publish Mapping rainfall')
    }else{
      await page.getByRole('slider').first().press('End')
      await expect(output).toContainText('72 / 100')
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320)
    await page.getByText('Close simulation').tap()
    await expect(output).toHaveCount(0)
  }
  await page.close()
})

test('server renders case content and gallery links without JavaScript',async({browser,baseURL})=>{
  const page=await browser.newPage({baseURL,javaScriptEnabled:false})
  for(const slug of slugs){
    await page.goto('/work/'+slug)
    await expect(page.locator('#tradeoffs')).toBeVisible()
    if(slug!=='studentos')await expect(page.getByText('Try simulation')).toBeDisabled()
    for(const link of await page.locator('figure a').all()){
      expect((await page.request.get((await link.getAttribute('href'))!)).ok()).toBeTruthy()
    }
  }
  await page.close()
})
