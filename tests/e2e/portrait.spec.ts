import {test,expect,type Page} from '@playwright/test'

const dir='test-results/portrait/'
async function ready(page:Page){
  await page.goto('/')
  const photo=page.locator('[data-portrait] img')
  await expect(photo).toBeVisible()
  await photo.evaluate((img:HTMLImageElement)=>img.decode())
  await page.evaluate(()=>document.fonts.ready)
}
test('portrait breakpoints, reserved space, themes and static captures',async({page})=>{
  test.setTimeout(160000)
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.setViewportSize({width:1440,height:960})
  await page.addInitScript(()=>{
    new PerformanceObserver(list=>{
      for(const e of list.getEntries() as (PerformanceEntry & {hadRecentInput:boolean,value:number})[]){
        if(!e.hadRecentInput)performance.mark('shift',{detail:e.value})
      }
    }).observe({type:'layout-shift',buffered:true})
  })
  await ready(page)
  const curves=page.locator('[data-portrait] svg').first().locator('path')
  await expect(curves).toHaveCount(3)
  expect(await curves.evaluateAll(paths=>paths.reduce((n,p)=>n+(p.getAttribute('d')?.match(/M/g)?.length??0),0))).toBe(36)
  await expect(page.getByRole('slider')).toBeEnabled()
  await page.evaluate(()=>Promise.all(Array.from(document.images,i=>{i.loading='eager';return i.decode()})))
  const shift=await page.evaluate(()=>performance.getEntriesByName('shift').reduce((sum,e)=>sum+(e as PerformanceMark).detail,0))
  console.log('Initial layout shift sum',shift)
  expect(shift).toBeLessThan(.1)
  for(const scheme of ['dark','light'] as const){
    await page.emulateMedia({colorScheme:scheme})
    for(const width of [1440,390,320,768,1024,1920]){
      await page.setViewportSize({width,height:width<768?844:960})
      const image=page.locator('[data-portrait] img')
      await image.evaluate((i:HTMLImageElement)=>i.decode())
      expect(await image.evaluate((i:HTMLImageElement)=>i.currentSrc)).toContain(width<521?'phone.webp':'hero.webp')
      const title=await page.locator('h1').boundingBox()
      const face=await image.boundingBox()
      expect(width<768?face!.y>=title!.y+title!.height:face!.x>=title!.x+title!.width).toBe(true)
      await expect(image).toHaveCSS('animation-name','none')
      await expect(page.locator('[data-portrait] canvas')).toHaveCount(0)
      await page.screenshot({path:dir+scheme+'-'+width+'.jpg',quality:92})
      if(width===1440||width===390)await page.screenshot({path:dir+'full-'+scheme+'-'+width+'.jpg',quality:86,fullPage:true})
    }
  }
})
test('mouse depth, pause, context recovery and reduced motion change',async({page})=>{
  const errors:string[]=[]
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  page.on('pageerror',e=>errors.push(e.message))
  await page.setViewportSize({width:1440,height:960})
  await ready(page)
  const stage=page.locator('[data-portrait]')
  await expect(stage).toHaveAttribute('data-active','true')
  await page.mouse.move(1250,225)
  await expect.poll(()=>stage.evaluate(el=>Number(el.style.getPropertyValue('--px')))).toBeGreaterThan(.65)
  const canvas=stage.locator('canvas')
  if(await page.evaluate(()=>!!document.createElement('canvas').getContext('webgl2'))){
    await expect(canvas).toBeVisible({timeout:30000})
    const extension=await canvas.evaluateHandle((c:HTMLCanvasElement)=>c.getContext('webgl2')!.getExtension('WEBGL_lose_context'))
    expect(await extension.evaluate(ext=>!!ext)).toBe(true)
    await extension.evaluate(ext=>ext!.loseContext())
    await expect(canvas).toBeHidden()
    await expect(stage.locator('img')).toBeVisible()
    await extension.evaluate(ext=>ext!.restoreContext())
    await expect(canvas).toBeVisible()
    console.log('WebGL2 context lost and restored')
  }else console.log('WebGL2 unavailable in this browser')
  await page.screenshot({path:dir+'interactive.jpg',quality:92})
  await page.locator('#work').scrollIntoViewIfNeeded()
  await page.evaluate(()=>window.scrollTo(0,1700))
  await expect(stage).toHaveAttribute('data-active','false')
  await page.evaluate(()=>window.scrollTo(0,0))
  await expect(stage).toHaveAttribute('data-active','true')
  await page.emulateMedia({reducedMotion:'reduce'})
  await expect(stage).toHaveAttribute('data-active','false')
  await expect(canvas).toHaveCount(0)
  expect(errors).toEqual([])
})
for(const mode of ['touch','no-script','no-webgl']){
  test('portrait fallback '+mode,async({browser,baseURL})=>{
    const page=await browser.newPage({baseURL,hasTouch:mode==='touch',javaScriptEnabled:mode!=='no-script',viewport:{width:1280,height:900}})
    if(mode==='no-webgl')await page.addInitScript(()=>Object.defineProperty(window,'WebGL2RenderingContext',{value:undefined}))
    await ready(page)
    if(mode!=='no-script')await expect(page.getByRole('slider')).toBeEnabled()
    if(mode==='touch')await expect(page.locator('[data-portrait]')).toHaveAttribute('data-active','false')
    await expect(page.locator('h1')).toBeInViewport()
    await page.waitForTimeout(1200)
    await expect(page.locator('[data-portrait] canvas')).toHaveCount(0)
    await page.screenshot({path:dir+mode+'.jpg',quality:90})
    await page.close()
  })
}
