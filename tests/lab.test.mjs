import test from 'node:test'
import assert from 'node:assert/strict'
import {trace,parseArray,algorithms} from '../src/features/lab/arrays.ts'
import {walk,maze,methods} from '../src/features/lab/graph.ts'
import {plan} from '../src/features/lab/schedule.ts'
import {risk,posture,evaluate,scenarios,weighted} from '../src/features/lab/models.ts'

const samples=[[],[0],[5,-1,5,3,3],[-4,0,2,3],[9,6,1,0,-1],Array(20).fill(2)]
for(let n=0;n<80;n++)samples.push(Array.from({length:n%21},(_,i)=>(17*i+n*i*i)%13-5))
for(const name of Object.keys(algorithms)){
  test(name+' on edge cases and generated data',()=>{
    for(const data of samples){
      const original=data.slice()
      const sorted=[...data].sort((a,b)=>a-b)
      if(name.endsWith('search')){
        for(const target of [-10,0,2,3,5,9]){
          const {a,found}=trace(data,name,target).at(-1)
          assert.deepEqual(a,name==='Binary search'?sorted:data)
          if(data.includes(target))assert.equal(a[found],target)
          else assert.equal(found,-1)
        }
      }else assert.deepEqual(trace(data,name).at(-1).a,sorted)
      assert.deepEqual(data,original)
    }
  })
}
test('comparison and movement counts',()=>{
  const f=trace([3,2,1],'Bubble sort').at(-1)
  assert.deepEqual([f.comparisons,f.swaps,f.writes],[3,3,6])
  assert.equal(trace([1,2,3],'Bubble sort').at(-1).comparisons,2)
})
test('input validation',()=>{
  assert.deepEqual(parseArray('-3, 9,0'),[-3,9,0])
  for(const s of ['','1, ,3','4.5','99,a','1e9','100',Array(21).fill('1').join(' ')])assert.throws(()=>parseArray(s))
})
test('decision rules and thresholds',()=>{
  assert.equal(evaluate(92,[]).winner.title,'API design')
  assert.equal(evaluate(80,['API design']).winner.title,'Mapping rainfall')
  assert.equal(evaluate(85,['API design']).winner,undefined)
  assert.equal(evaluate(0,[],0).winner.title,'Mapping rainfall')
  assert.equal(evaluate(0,[],50,[]).winner,undefined)
})
test('risk factors and posture bounds',()=>{
  assert.equal(risk([100,100,100,0,100]).score,100)
  assert.equal(risk([0,0,0,100,0]).score,0)
  assert.equal(risk(scenarios[0].values).level,'Low')
  assert.throws(()=>risk([1000]))
  assert.equal(weighted([40,30],[60,40]),36)
  assert.equal(posture([]),58)
  assert.equal(posture([2,2]),83)
  assert.equal(posture([0,1,2]),100)
})
for(const method of methods)test(method+' reachability and grid boundaries',()=>{
  const start=maze()
  const f=walk(start,method).at(-1)
  assert.equal(f.route[0],start.start)
  assert.equal(f.route.at(-1),start.end)
  assert.equal(f.cost,f.route.slice(1).reduce((s,i)=>s+start.cells[i],0))
  assert.equal(new Set(f.seen).size,f.seen.length)
  if(method==='Breadth-first')assert.equal(f.route.length,7)
  if(method==='Dijkstra'||method==='A*')assert.equal(f.cost,12)
  assert.equal(walk({...start,end:start.start},method).at(-1).cost,0)
  assert.deepEqual(walk({start:1,end:2,cells:[0,1,1,0],cols:2},method).at(-1).route,[])
  assert.throws(()=>walk({start:0,end:2,cells:[1,-1,1],cols:3},method))
})
test('A* matches Dijkstra across weighted grids',()=>{
  for(let k=1;k<80;k++){
    const g=maze(0)
    g.cells=g.cells.map((_,i)=>i===g.start||i===g.end?1:(i*i*k+k*i+5)%7)
    const best=walk(g,'Dijkstra').at(-1),other=walk(g,'A*').at(-1)
    assert.equal(best.cost,other.cost)
    assert.equal(!!best.route.length,!!other.route.length)
  }
})
const task={name:'A',minutes:30,due:100,priority:1}
test('commitments, breaks, deadlines, priority and free time',()=>{
  const result=plan([task,{...task,name:'B',priority:3},{...task,name:'C'}],0,110,10,[[30,50]])
  assert.deepEqual(result.blocks.map(b=>b.label),['B','Commitment','Break','A'])
  assert.equal(result.free,20)
  assert.equal(result.skipped[0].name,'C')
  assert.equal(plan([task],70,110,0,[]).skipped.length,0)
  assert.equal(plan([task],71,110,0,[]).skipped.length,1)
  assert.equal(plan([],0,60,0,[]).free,60)
})
test('invalid windows, jobs, overlapping or out-of-window events',()=>{
  for(const fixed of [[[5,12],[11,13]],[[10,61]],[[20,10]]])assert.throws(()=>plan([],0,60,0,fixed))
  assert.throws(()=>plan([],20,10,0,[]))
  for(const change of [{name:' '},{minutes:0},{priority:6},{due:NaN}])assert.throws(()=>plan([{...task,...change}],0,100,10,[]))
})
