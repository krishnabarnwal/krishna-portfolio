import {test,expect,type Page} from '@playwright/test'
import {routes} from '../../src/content/portfolio'

const widths=[320,390,768,1024,1440,1920]
const prod=process.env.TEST_PRODUCTION==='1'
function monitor(page:Page){
  const errors:string[]=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error'||/hydration failed|did not match/i.test(m.text())) errors.push(m.text())})
  return errors
}
async function fit(page:Page,width:number){
  await page.setViewportSize({width,height:width<768?844:960})
  await page.evaluate(()=>document.fonts.ready)
  expect(await page.evaluate(()=>document.documentElement.scrollWidth),page.url()+' at '+width).toBeLessThanOrEqual(width)
}
async function palette(page:Page){
  return page.evaluate(()=>{
    const css=getComputedStyle(document.documentElement)
    const lum=(token:string)=>{
      const sample=document.createElement('span')
      sample.style.color='var(--'+token+')'
      document.body.appendChild(sample)
      const rgb=getComputedStyle(sample).color.match(/\d+/g)!
      sample.remove()
      return rgb.slice(0,3).reduce((total,channel,i)=>{
        const x=Number(channel)/255
        return total+(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)*[.2126,.7152,.0722][i]!
      },0)
    }
    const ratio=(a:string,b:string)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05)
    const minimum=(names:string[])=>Math.min(...names.flatMap(a=>['canvas','surface','raised'].map(b=>ratio(a,b))))
    return {scheme:css.colorScheme,text:Math.min(minimum(['ink','muted','accent','danger']),ratio('accent','on')),control:minimum(['focus','edge'])}
  })
}
test('color, contrast, responsive home and motion',async({page})=>{
  const errors=monitor(page)
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto('/')
  await page.waitForSelector('fieldset:enabled')
  await page.evaluate(()=>Promise.all(Array.from(document.images,img=>{img.loading='eager';return img.decode()})))
  for(const scheme of ['dark','light'] as const){
    await page.emulateMedia({colorScheme:scheme})
    await expect(page.locator('html')).toHaveCSS('color-scheme',scheme)
    const contrast=await palette(page)
    console.log('Contrast',contrast)
    expect(contrast.text).toBeGreaterThanOrEqual(4.5)
    expect(contrast.control).toBeGreaterThanOrEqual(3)
    for(const width of widths){
      await fit(page,width)
      await expect(page.locator('h1')).toBeInViewport()
      await expect(page.locator('.primary.action')).toHaveCSS('transition-duration','0s')
      if(width===390||width===1440) await page.screenshot({path:'test-results/'+scheme+'-'+width+'.jpg',quality:88,fullPage:true})
    }
  }
  await page.evaluate(()=>window.scrollTo(0,300))
  await expect(page.locator('header')).toHaveAttribute('data-raised','')
  expect(errors).toEqual([])
})
test('stored overrides at the first animation frame and system changes',async({page})=>{
  const errors=monitor(page)
  await page.addInitScript(()=>{
    const obs=new MutationObserver(()=>{
      if(document.querySelector('header')){
        obs.disconnect()
        requestAnimationFrame(()=>performance.mark('initial-'+getComputedStyle(document.documentElement).colorScheme))
      }
    })
    obs.observe(document,{childList:true,subtree:true})
  })
  await page.goto('/')
  for(const theme of ['light','dark']){
    await page.getByRole('button',{name:'Toggle color theme'}).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme',theme)
    await page.reload()
    await expect.poll(()=>page.evaluate(()=>performance.getEntriesByType('mark').find(m=>m.name.startsWith('initial-'))?.name)).toBe('initial-'+theme)
    await expect(page.locator('html')).toHaveCSS('color-scheme',theme)
  }
  await page.getByRole('button',{name:'Use system theme'}).click()
  await page.emulateMedia({colorScheme:'light'})
  await expect(page.locator('html')).toHaveCSS('color-scheme','light')
  expect(errors).toEqual([])
})
test('responsive routes and nested current indicator',async({page})=>{
  test.setTimeout(180000)
  const errors=monitor(page)
  for(const route of routes){
    await page.goto(route)
    for(const width of widths) await fit(page,width)
    if(route.startsWith('/work/')) await expect(page.locator('.primaryNav [aria-current=location]')).toHaveText('Work')
  }
  expect(errors).toEqual([])
})
test('showcase visibility, controls and keyboard',async({page})=>{
  test.setTimeout(150000)
  const errors=monitor(page)
  const response=await page.goto('/design-system')
  if(prod){
    expect(response?.status()).toBe(404)
    await expect(page.locator('h1')).toHaveText('Page not found')
    return
  }
  await expect(page.locator('meta[name=robots]').first()).toHaveAttribute('content',/noindex/)
  await page.emulateMedia({reducedMotion:'reduce'})
  for(const scheme of ['dark','light'] as const){
    await page.emulateMedia({colorScheme:scheme})
    for(const width of widths){
      await fit(page,width)
      if(width===390||width===1440) await page.screenshot({path:'test-results/showcase-'+scheme+'-'+width+'.png',fullPage:true})
    }
  }
  const trigger=page.getByRole('button',{name:'Open dialog'})
  await trigger.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  await page.getByRole('button',{name:'About controls'}).focus()
  await expect(page.getByRole('tooltip')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('tooltip')).toBeHidden()
  await page.getByRole('button',{name:'AI agents'}).click()
  await expect(page.locator('.project')).toHaveCount(1)
  await page.getByRole('switch').click()
  await expect(page.locator('.tags')).toHaveCount(0)
  await page.getByRole('searchbox').fill('no matches')
  await expect(page.locator('.project')).toHaveCount(0)
  await expect(page.locator('.spinner')).toHaveCSS('animation-name','none')
  await page.getByRole('button',{name:'Dark',exact:true}).click()
  await page.getByRole('button',{name:'Use system',exact:true}).click()
  await expect(page.locator('html')).toHaveCSS('color-scheme','light')
  expect(errors).toEqual([])
})
