'use client'
export default function ErrorBoundary({reset}:{reset:()=>void}){
  return <section className="reading" role="alert"><h1>This page couldn’t load.</h1>
    <button className="underline p-3" onClick={reset}>Try again</button><a className="underline p-3" href="/">Home</a>
  </section>
}
