import {test} from 'node:test'
import assert from 'node:assert/strict'
import {projects, routes, profile} from '../src/content/portfolio.ts'

test('all project routes are unique and published',()=>{
  assert.equal(routes.length,new Set(routes).size)
  assert.ok(!routes.includes('/journal'))
  for(const item of projects){
    assert.match(item.slug,/^[a-z0-9-]+$/)
    assert.ok(routes.includes('/work/'+item.slug))
    assert.ok(item.stack.length && item.summary && item.status)
  }
})
test('links are HTTPS and project limits are explicit',()=>{
  const bySlug=Object.fromEntries(projects.map(p=>[p.slug,p]))
  assert.match(bySlug['sentinelx-ai'].demo.label,/simulated/i)
  assert.match(bySlug['studentos'].status,/active development/i)
  assert.match(bySlug['bhumi-raksha'].summary,/deterministic/i)
  for(const href of [...Object.values(profile.links),...projects.flatMap(p=>[p.source,p.demo?.href]).filter(Boolean)])
    assert.equal(new URL(href).protocol,'https:')
})
