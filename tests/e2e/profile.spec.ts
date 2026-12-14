import {test,expect} from '@playwright/test'
import {profile,projects,routes} from '../../src/content/portfolio'

const sections=['about','experience','resume','contact']
const folder=process.env.TEST_PRODUCTION?'profile':'devprofile'
test.use({contextOptions:{reducedMotion:'reduce'}})

test('personal pages, links, photos, themes and responsive widths',async({page})=>{
  test.setTimeout(180000)
  const errors:string[]=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
  for(const route of sections){
    await page.goto('/'+route)
    const main=page.locator('main')
    await expect(main.locator('h1')).toBeVisible()
    await expect(main).toContainText(profile.name)
    await expect(main).not.toContainText(/CGPA|finalist|winner|Present\b/i)
    for(const href of await main.locator('a').evaluateAll(links=>links.map(a=>a.getAttribute('href')))){
      expect([...routes,...Object.values(profile.links),'mailto:'+profile.email]).toContain(href)
    }
    if(route==='about'){
      await expect(main.locator('img')).toHaveCount(2)
      for(const item of projects)await expect(main.locator('a[href="/work/'+item.slug+'"]').first()).toBeVisible()
    }
    if(route==='experience'||route==='resume'){
      for(const [event] of profile.events)await expect(main).toContainText(event!)
    }
    if(route==='experience'){
      await expect(main).toContainText(profile.internship.start)
      await expect(main).toContainText('College-level participation')
      for(const score of [profile.ygpa,...profile.semesters])await expect(main).toContainText(score)
    }
    await page.evaluate(async()=>{
      await document.fonts.ready
      for(const image of document.images){
        image.scrollIntoView()
        await image.decode()
      }
      window.scrollTo(0,0)
    })
    for(const colorScheme of ['dark','light'] as const){
      await page.emulateMedia({colorScheme,reducedMotion:'reduce'})
      for(const width of [320,390,768,1024,1440,1920]){
        await page.setViewportSize({width,height:width>=768?960:844})
        expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
        if(width===390||width===1440){
          await page.waitForTimeout(380)
          await page.screenshot({path:'test-results/'+folder+'/'+route+'-'+colorScheme+'-'+width+'.jpg',fullPage:true,quality:90})
        }
      }
    }
  }
  expect(errors).toEqual([])
})

test('contact and resume keyboard actions with clipboard success and denial',async({page,context,baseURL})=>{
  await context.grantPermissions(['clipboard-read','clipboard-write'],{origin:baseURL})
  for(const route of ['/contact','/resume']){
    await page.goto(route)
    const main=page.locator('main')
    await expect(main.locator('a[href^="mailto"]')).toHaveAttribute('href','mailto:'+profile.email)
    for(const href of Object.values(profile.links))await expect(main.locator('a[href="'+href+'"]')).toHaveCount(1)
    const copy=main.getByRole('button',{name:'Copy email'})
    await copy.focus()
    await page.keyboard.press('Enter')
    await expect(main.getByRole('status')).toHaveText('Email copied.')
    expect(await page.evaluate(()=>navigator.clipboard.readText())).toBe(profile.email)
    await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true}))
    await copy.click()
    await expect(main.getByRole('status')).toContainText('manually')
  }
})

test('one page A4 resume, print button and print-only visibility',async({page})=>{
  await page.goto('/resume')
  await expect(page.locator('a[download]')).toHaveCount(0)
  await page.evaluate(()=>{window.print=()=>{document.body.dataset.printed='yes'}})
  await page.getByRole('button',{name:'Print résumé'}).click()
  await expect(page.locator('body')).toHaveAttribute('data-printed','yes')
  await page.emulateMedia({media:'print'})
  await page.setViewportSize({width:680,height:1024})
  await page.evaluate(()=>document.fonts.ready)
  for(const selector of ['footer','.shell','main button'])await expect(page.locator(selector).first()).toBeHidden()
  await expect(page.getByText(profile.role,{exact:true})).toHaveCSS('color','rgb(17, 17, 17)')
  await expect(page.locator('main')).toContainText(profile.courses)
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(680)
  const pdf=(await page.pdf({preferCSSPageSize:true})).toString('latin1')
  expect(pdf).not.toContain('/URI (http://127.0.0.1')
  expect(pdf).toContain('/URI (mailto:'+profile.email)
  expect(pdf.match(/\/Type\s*\/Page\b/g)).toHaveLength(1)
  expect(pdf).toMatch(/\/MediaBox\s*\[0 0 59[45][.\d]* 84[12]/)
  await page.screenshot({path:'test-results/'+folder+'/resume-print.jpg',fullPage:true,quality:92})
})

test('personal routes keep core content with scripts disabled',async({browser,baseURL})=>{
  const page=await browser.newPage({baseURL,javaScriptEnabled:false,viewport:{width:320,height:700}})
  for(const route of sections){
    await page.goto('/'+route)
    const main=page.locator('main')
    await expect(main.locator('h1')).toBeVisible()
    await expect(main.locator('button')).toHaveCount(0)
    if(route==='resume'||route==='contact')await expect(main.locator('a[href^="mailto:"]')).toBeVisible()
  }
  await page.close()
})
