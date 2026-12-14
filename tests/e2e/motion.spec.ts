import {test,expect} from '@playwright/test'
import {experiments} from '../../src/features/lab/registry'

test('Route entry, history restoration, deep links and reduced motion',async({page})=>{
  const errors:string[]=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
  await page.goto('/')
  await page.waitForSelector('fieldset:enabled')
  await page.evaluate(()=>{
    document.addEventListener('animationstart',e=>{
      if(e.animationName==='arrive')document.body.dataset.seen='yes'
    })
  })
  await page.getByText('View My Work').click()
  await expect(page.locator('#work h2')).toBeInViewport()
  const y=await page.evaluate(()=>scrollY)
  await page.locator('.primaryNav a[href="/work"]').press('Enter')
  await expect(page.locator('h1')).toHaveText('Work')
  await expect(page.locator('body')).toHaveAttribute('data-seen','yes')
  await page.goBack()
  await expect(page).toHaveURL(/#work$/)
  await expect.poll(()=>page.evaluate(()=>scrollY)).toBeGreaterThan(y-140)
  await page.goForward()
  await expect(page.locator('h1')).toHaveText('Work')
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.locator('.primaryNav a[href="/about"]').click()
  await expect(page).toHaveURL(/about$/)
  await expect(page.locator('h1')).toHaveCSS('animation-name','none')
  await expect(page.locator('main')).not.toHaveAttribute('data-arriving','')
  await page.goto('/#work')
  await expect(page.locator('#work h2')).toBeInViewport()
  expect(errors).toEqual([])
})

test('Presentation cues, next experiment, narrow reflow and keyboard exit',async({page})=>{
  test.setTimeout(150000)
  for(const [i,[slug,title]] of experiments.entries()){
    await page.goto('/lab/'+slug)
    await page.getByRole('button',{name:'Presentation mode'}).press('Enter')
    await expect(page.locator('.lb-tools h1')).toContainText(title)
    await expect(page.locator('.lb-cue a')).toHaveAttribute('href','/lab/'+experiments[(i+1)%experiments.length]![0])
    for(const width of [320,390,768,1024,1440,1920]){
      await page.setViewportSize({width,height:844})
      await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
      await expect(page.getByRole('button',{name:'Exit presentation'})).toBeInViewport()
    }
    await page.keyboard.press('Escape')
    await expect(page.getByRole('button',{name:'Presentation mode'})).toBeFocused()
  }
})

test('User journey recording',async({browser,baseURL})=>{
  test.skip(!process.env.TEST_PRODUCTION,'Production recording only')
  const page=await browser.newPage({baseURL,viewport:{width:1280,height:850},recordVideo:{dir:'test-results/video8',size:{width:1280,height:850}}})
  const video=page.video()!
  await page.goto('/')
  await page.waitForSelector('fieldset:enabled')
  await page.waitForTimeout(1300)
  await page.mouse.move(930,310,{steps:28})
  await page.mouse.move(480,340,{steps:25})
  await page.getByText('View My Work').click()
  await page.locator('.story figure').first().hover()
  await page.waitForTimeout(1000)
  await page.locator('.story a').first().click()
  await expect(page.locator('h1')).toHaveText('SentinelX AI')
  await page.waitForTimeout(1200)
  await page.locator('.primaryNav a[href="/lab"]').click()
  await page.waitForTimeout(900)
  await page.locator('.lb-entry h2 a').first().click()
  await page.getByRole('button',{name:'Presentation mode'}).click()
  for(let i=0;i<2;i++){
    await page.getByRole('button',{name:'Run cycle'}).click()
    await page.waitForTimeout(1100)
  }
  await page.keyboard.press('Escape')
  await page.getByRole('button',{name:'Toggle color theme'}).click()
  await page.waitForTimeout(650)
  await page.locator('.primaryNav a[href="/contact"]').click()
  await expect(page).toHaveURL(/contact$/)
  await page.waitForTimeout(1300)
  await page.close()
  await video.saveAs('test-results/phase8/journey.webm')
})
