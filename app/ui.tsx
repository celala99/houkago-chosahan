'use client'
import {animate, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform} from 'framer-motion'
import {useEffect, useRef, useState, type CSSProperties, type ReactNode} from 'react'
import {characters} from './data'

export type CharacterName = keyof typeof characters

export const vars = (o:Record<string,string|number>) => o as CSSProperties

export function Character({name, lazy = true}:{name:CharacterName; lazy?:boolean}) {
  return <img src={'/characters/'+name+'.webp'} alt={characters[name]} loading={lazy?'lazy':'eager'} decoding="async" draggable={false}/>
}

export function Arrow({children='→'}:{children?:ReactNode}) {
  return <span className="arrow" aria-hidden="true">{children}</span>
}

export function Button({href, children, secondary=false, yellow=false}:{href:string;children:ReactNode;secondary?:boolean;yellow?:boolean}) {
  return <Magnetic><a className={'button'+(secondary?' secondary':'')+(yellow?' yellow':'')} href={href}><span className="button-bg" aria-hidden="true"/><span className="button-text">{children}<Arrow/></span></a></Magnetic>
}

/** カーソルに少し吸い付くラッパー */
export function Magnetic({children}:{children:ReactNode}) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x,{stiffness:220,damping:16}), sy = useSpring(y,{stiffness:220,damping:16})
  return <motion.span className="magnetic" style={{x:sx,y:sy}}
    onPointerMove={e=>{
      if (e.pointerType!=='mouse') return
      const r = e.currentTarget.getBoundingClientRect()
      x.set((e.clientX-(r.left+r.width/2))*.28); y.set((e.clientY-(r.top+r.height/2))*.36)
    }}
    onPointerLeave={()=>{x.set(0);y.set(0)}}>{children}</motion.span>
}

export function Reveal({children,className='',delay=0}:{children:ReactNode;className?:string;delay?:number}) {
  const reduce = useReducedMotion()
  return <motion.div className={className} initial={reduce?false:{opacity:0,y:38,scale:.97}} whileInView={{opacity:1,y:0,scale:1}} viewport={{once:true,amount:.12}} transition={{duration:.75,delay,ease:[.2,.9,.3,1]}}>{children}</motion.div>
}

/** 行ごとに下からせり上がる見出し（外枠を監視して、文字は枠内でアニメーション） */
export function Heading({lines,as:Tag='h2',className=''}:{lines:string[];as?:'h1'|'h2';className?:string}) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLHeadingElement>(null)
  const inView = useInView(ref,{once:true,amount:.5})
  return <Tag ref={ref} className={className} aria-label={lines.join('')}>
    {lines.map((line,i)=><span className="line" key={line} aria-hidden="true">
      <motion.span className="line-in" initial={reduce?false:{y:'108%',rotate:5}} animate={inView||reduce?{y:0,rotate:0}:undefined} transition={{duration:.8,delay:i*.12,ease:[.2,.9,.3,1]}}>{line}</motion.span>
    </span>)}
  </Tag>
}

export function Label({english,children}:{english:string;children:ReactNode}) {
  return <p className="section-label"><span>{english}</span>{children}</p>
}

/** マウスに合わせて少し傾くカード */
export function Tilt({children,className=''}:{children:ReactNode;className?:string}) {
  const mx = useMotionValue(0), my = useMotionValue(0)
  const rx = useSpring(useTransform(my,[-.5,.5],[8,-8]),{stiffness:180,damping:16})
  const ry = useSpring(useTransform(mx,[-.5,.5],[-10,10]),{stiffness:180,damping:16})
  return <motion.div className={className} style={{rotateX:rx,rotateY:ry,transformPerspective:900}}
    onPointerMove={e=>{
      if (e.pointerType!=='mouse') return
      const r = e.currentTarget.getBoundingClientRect()
      mx.set((e.clientX-r.left)/r.width-.5); my.set((e.clientY-r.top)/r.height-.5)
    }}
    onPointerLeave={()=>{mx.set(0);my.set(0)}}>{children}</motion.div>
}

/** 数字を含む文字列を、見えたときにカウントアップ */
export function CountText({value}:{value:string}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref,{once:true,amount:.6})
  const reduce = useReducedMotion()
  const [t,setT] = useState(1)
  useEffect(()=>{
    if (!inView || reduce) return
    setT(0)
    const c = animate(0,1,{duration:1.6,ease:[.2,.8,.2,1],onUpdate:setT})
    return ()=>c.stop()
  },[inView,reduce])
  return <span ref={ref} className="count">{value.split(/(\d+)/).map((p,i)=>/^\d+$/.test(p)?String(Math.round(+p*t)):p)}</span>
}

/** セクション上端のゆらゆら波 */
export function Wave() {
  return <div className="wave-top" aria-hidden="true"><svg viewBox="0 0 2880 80" preserveAspectRatio="none"><path d="M0 40C240 0 480 0 720 40S1200 80 1440 40C1680 0 1920 0 2160 40S2640 80 2880 40V0H0Z"/></svg></div>
}
