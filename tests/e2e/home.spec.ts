import {test,expect} from '@playwright/test'
import {profile,projects,routes} from '../../src/content/portfolio'

test('simulated decision boundaries, keyboard, memory and reset',async({page})=>{
  const errors:string[]=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  await page.goto('/')
  const score=page.getByRole('slider')
  const result=page.locator('output')
  await expect(score).toBeEnabled()
  await expect(result).toContainText('Mapping rainfall')
  await score.fill('84')
  await expect(result).toContainText('Mapping rainfall')
  await score.press('ArrowRight')
  await expect(result).toContainText('Hold')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('checkbox')).toBeFocused()
  await page.keyboard.press('Space')
  await expect(result).toContainText('API design')
  await score.press('End')
  await expect(result).toContainText('Hold')
  await page.getByRole('button',{name:'Reset',exact:true}).click()
  await expect(score).toHaveValue('80')
  await expect(page.getByRole('checkbox')).toBeChecked()
  await expect(result).toContainText('Mapping rainfall')
  await page.getByText('Back to top').click()
  await expect(page.locator('h1')).toBeInViewport()
  expect(errors).toEqual([])
})

test('homepage destinations, image decoding and individual captures',async({page})=>{
  await page.setViewportSize({width:1440,height:960})
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto('/')
  await expect(page.getByRole('slider')).toBeEnabled()
  await page.evaluate(()=>document.fonts.ready)
  const links=await page.locator('a').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')!))
  const external=[profile.links.GitHub,profile.links.LinkedIn,'mailto:'+profile.email,...projects.flatMap(p=>[p.demo?.href,p.source]).filter(Boolean)]
  for(const link of new Set(links)){
    if(link.startsWith('#')) await expect(page.locator(link)).toHaveCount(1)
    else if(link.startsWith('/')) expect(routes).toContain(link)
    else expect(external).toContain(link)
  }
  for(const url of external) expect(links).toContain(url)
  await page.screenshot({path:'test-results/hero.jpg',quality:94})
  for(const project of projects){
    const story=page.locator('#'+project.slug)
    await expect(story.locator('h3')).toHaveText(project.name)
    await expect(story.locator('a').first()).toHaveAttribute('href','/work/'+project.slug)
    await story.evaluate(el=>el.scrollIntoView({block:'center'}))
    await story.evaluate(el=>Promise.all(Array.from(el.querySelectorAll('img'),i=>i.decode())))
    await story.screenshot({path:'test-results/'+project.slug+'.jpg',quality:94})
  }
})
test('no scripts still shows work, historical context and email',async({browser,baseURL})=>{
  const page=await browser.newPage({javaScriptEnabled:false,baseURL})
  await page.goto('/')
  await expect(page.locator('.story')).toHaveCount(4)
  await expect(page.getByText(/Previously recorded/)).toBeVisible()
  await expect(page.getByText(profile.email)).toBeVisible()
  await expect(page.getByRole('slider')).toBeDisabled()
  await page.close()
})
