'use client'
import {lazy,Suspense,Component,type ComponentType,type ReactNode} from 'react'

class SceneBoundary extends Component<{children:ReactNode}>{
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  render(){return this.state.failed?null:this.props.children}
}
export function createSceneLayer(load:()=>Promise<{default:ComponentType}>) {
  const Scene=lazy(async()=>{
    try{return await load()}catch{return {default:()=>null}}
  })
  return function SceneLayer(){
    return <SceneBoundary><Suspense fallback={null}><Scene/></Suspense></SceneBoundary>
  }
}
