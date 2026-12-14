'use client'
import {useEffect,useRef} from 'react'
import {BufferGeometry,Group,IcosahedronGeometry,LineBasicMaterial,LineLoop,Mesh,MeshBasicMaterial,PerspectiveCamera,Scene,Vector3,WebGLRenderer} from 'three'

// One tilted track and two beacons. Draw only on resize, restoration or pointer changes.
export default function OrbitScene(){
  const ref=useRef<HTMLCanvasElement>(null)
  useEffect(()=>{
    const canvas=ref.current
    const stage=canvas?.parentElement
    if(!canvas||!stage)return
    const context=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})
    if(!context)return
    let renderer:WebGLRenderer
    try {renderer=new WebGLRenderer({canvas,context,alpha:true,antialias:true})}
    catch{return}
    const camera=new PerspectiveCamera(40,700/650,.1,30)
    camera.position.z=8
    const scene=new Scene()
    const track=new Group()
    scene.add(track)
    const points=Array.from({length:160},(_,i)=>{
      const a=i*Math.PI/80
      return new Vector3(2.69*Math.cos(a),2.69*Math.sin(a),0)
    })
    const ring=new BufferGeometry().setFromPoints(points)
    const line=new LineBasicMaterial({color:0x9978ff,transparent:true,opacity:.64})
    track.add(new LineLoop(ring,line))
    const shape=new IcosahedronGeometry(.046,1)
    const tint=new MeshBasicMaterial({color:0x9875ff})
    for(const i of [7,86]){
      const beacon=new Mesh(shape,tint)
      beacon.position.copy(points[i]!)
      track.add(beacon)
    }
    const stop=()=>{canvas.hidden=true}
    const draw=()=>{
      if(context.isContextLost()||stage.dataset.active!=='true')return
      const x=Number(stage.style.getPropertyValue('--px'))
      const y=Number(stage.style.getPropertyValue('--py'))
      track.rotation.set(1.29+y*.07,.04+x*.08,-.26+x*.04,'ZXY')
      try{renderer.render(scene,camera);canvas.hidden=false}
      catch{stop()}
    }
    const resize=()=>{
      renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5))
      renderer.setSize(stage.clientWidth,stage.clientHeight,false)
      draw()
    }
    const onLost=(event:Event)=>{event.preventDefault();stop()}
    canvas.addEventListener('webglcontextlost',onLost)
    canvas.addEventListener('webglcontextrestored',draw)
    const observer=new ResizeObserver(resize)
    observer.observe(stage)
    stage.addEventListener('depth',draw)
    resize()
    return ()=>{
      observer.disconnect()
      stage.removeEventListener('depth',draw)
      canvas.removeEventListener('webglcontextlost',onLost)
      canvas.removeEventListener('webglcontextrestored',draw)
      ring.dispose();line.dispose();shape.dispose();tint.dispose();renderer.dispose()
    }
  },[])
  return <canvas ref={ref} aria-hidden="true"/>
}
