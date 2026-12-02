'use client'
import {MotionConfig, motion, useReducedMotion, useScroll, useTransform} from 'framer-motion'
import {useEffect,useRef,useState,type ReactNode} from 'react'
import {activities, characters, contactUrl, members, nav, news, project} from './data'

type CharacterName = keyof typeof characters
const crew: CharacterName[] = ['hokagon','cat','robot','dog']

function Character({name, lazy = true}:{name:CharacterName; lazy?:boolean}) {
  return <img src={'/characters/'+name+'.webp'} alt={characters[name]} loading={lazy?'lazy':'eager'} decoding="async"/>
}

function Arrow({children='→'}:{children?:ReactNode}) {
  return <span className="arrow" aria-hidden="true">{children}</span>
}

function Button({href, children, secondary=false}:{href:string;children:ReactNode;secondary?:boolean}) {
  return <a className={'button'+(secondary?' secondary':'')} href={href}>{children}<Arrow/></a>
}

export function Header({subpage=false}:{subpage?:boolean}) {
  const [open,setOpen] = useState(false)
  const [scrolled,setScrolled] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(()=>{
    const onScroll = () => setScrolled(window.scrollY>12)
    onScroll()
    window.addEventListener('scroll',onScroll,{passive:true})
    return ()=>window.removeEventListener('scroll',onScroll)
  },[])
  useEffect(()=>{
    const close = (event:KeyboardEvent) => {
      if (event.key==='Escape' && open) {setOpen(false);toggle.current?.focus()}
    }
    const desktop = matchMedia('(min-width: 1021px)')
    const resize = () => {if(desktop.matches) setOpen(false)}
    desktop.addEventListener('change',resize)
    window.addEventListener('keydown',close)
    return ()=>{
      desktop.removeEventListener('change',resize)
      window.removeEventListener('keydown',close)
    }
  },[open])
  return <header className={'header'+(scrolled?' scrolled':'')+(open?' opened':'')}>
    <a href="#main" className="skip">本文へ移動</a>
    <div className="header-inner">
      <a className="brand" href={subpage?'/':'#home'} onClick={()=>setOpen(false)}>
        <span className="lens" aria-hidden="true"/><span>放課後調査班</span>
      </a>
      <button className="menu-toggle" type="button" ref={toggle} onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="site-nav" aria-label={open?'メニューを閉じる':'メニューを開く'}><span/><span/></button>
      <nav id="site-nav" className={open?'expanded':''} aria-label="メインナビゲーション">
        {nav.map(([id,label])=><a className={id==='contact'?'nav-contact':''} href={(subpage?'/':'')+'#'+id} key={id} onClick={()=>setOpen(false)}>{label}{id==='contact'&&<Arrow>↗</Arrow>}</a>)}
        <div className="menu-mascot"><Character name="hokagon"/></div>
      </nav>
    </div>
  </header>
}

function Reveal({children,className=''}:{children:ReactNode;className?:string}) {
  const reduce=useReducedMotion()
  return <MotionConfig reducedMotion="user"><motion.div className={className} initial={reduce?false:{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.48,ease:'easeOut'}}>{children}</motion.div></MotionConfig>
}

function Label({english,children}:{english:string;children:ReactNode}) {
  return <p className="section-label"><span>{english}</span>{children}</p>
}

function Trail({className=''}:{className?:string}) {
  const reduce=useReducedMotion()
  return <svg className={'trail '+className} viewBox="0 0 610 430" aria-hidden="true">
    <motion.path d="M12 322C73 381 167 369 264 295S447 124 574 182" initial={reduce?false:{pathLength:0}} whileInView={{pathLength:1}} viewport={{once:true}} transition={{duration:1.45}}/>
    <motion.path d="M557 159L580 184L550 192" initial={reduce?false:{pathLength:0}} whileInView={{pathLength:1}} viewport={{once:true}} transition={{duration:.4,delay:1.1}}/>
  </svg>
}

export function Hero() {
  return <section className="hero" id="home">
    <div className="wrap hero-grid">
      <div className="hero-heading">
        <h1><span>放課後から、</span><span>世の中をちょっと</span><span className="highlight">面白く。</span></h1>
      </div>
      <div className="hero-visual">
        <div className="hero-blob" aria-hidden="true"/>
        <Trail/>
        <span className="hero-spark" aria-hidden="true">✳</span>
        <span className="hero-star" aria-hidden="true">✧</span>
        {crew.map((name,index)=><div className={'hero-character '+name} style={{animationDelay:(.14*index)+'s'}} key={name}><div className="float"><Character name={name} lazy={false}/></div></div>)}
      </div>
      <div className="hero-text">
        <p>高校生と社会をつなぐ、<br/>放課後の実践チーム。</p>
        <Button href="#about">私たちについて詳しく</Button>
      </div>
      <a href="#about" className="hero-scroll"><span aria-hidden="true">↓</span> スクロール</a>
    </div>
    <div className="wave" aria-hidden="true"/>
  </section>
}

export function About() {
  const area=useRef<HTMLElement>(null)
  const {scrollYProgress}=useScroll({target:area,offset:['start end','end start']})
  const x=useTransform(scrollYProgress,[0,1],[-12,12])
  const y=useTransform(scrollYProgress,[0,1],[12,-12])
  const reduce=useReducedMotion()
  return <section id="about" className="about band" ref={area}>
    <div className="wrap">
      <div className="about-grid">
        <Reveal><Label english="ABOUT">私たちについて</Label>
          <h2>高校生と社会をつなぐ、<br className="wide"/>放課後の実践チーム。</h2>
          <p className="body-copy">放課後調査班は、高校生の「やってみたい！」を地域・企業・行政などの社会とつなぎ、実践につなげるチームです。</p>
        </Reveal>
        <div className="about-art"><motion.span style={reduce?{}:{y}} aria-hidden="true">?</motion.span><motion.div style={reduce?{}:{x}}><Character name="cat"/></motion.div></div>
      </div>
      <Reveal><ol className="steps">{['調べる','つながる','考える','動く','伝える'].map((step,i)=><li key={step}>{step}{i<4&&<Arrow/>}</li>)}</ol></Reveal>
    </div>
  </section>
}

export function Activities() {
  return <section className="band" id="activities"><div className="wrap">
    <Reveal><Label english="WHAT WE DO">活動</Label><h2>放課後から、できること。</h2></Reveal>
    <div className="activity-grid">{activities.map(activity=><Reveal key={activity.kind} className={'activity '+activity.kind}>
      <div className="activity-visual"><i aria-hidden="true">{activity.kind==='stage'?'✦':'✳'}</i><Character name={activity.character}/></div>
      <div className="activity-copy"><h3>{activity.title.map(line=><span key={line}>{line}</span>)}</h3><p>{activity.description}</p><a href={activity.href} className="text-link">{activity.link}<Arrow/></a></div>
    </Reveal>)}</div>
  </div></section>
}

export function Project({detail=false}:{detail?:boolean}) {
  const Title=detail?'h1':'h2'
  return <section id="project" className="band project"><div className="wrap">
    <Reveal><Label english="PROJECT">{detail?'大会案内':'進行中のプロジェクト'}</Label></Reveal>
    <div className="project-grid">
      <Reveal>
        <span className="project-status">開催に向けて準備中</span>
        <Title className="project-title">高校生 × 大人<br/>協働プレゼン大会</Title>
        <p className="project-date"><strong>{project.date}</strong> 開催予定</p>
        <p className="body-copy">高校生と地域・企業・行政などの大人が一緒に活動し、同じステージで成果を発表します。</p>
        {detail?<Button href="/#project" secondary>トップに戻る</Button>:<Button href={project.link}>詳しく見る</Button>}
      </Reveal>
      <Reveal className="facts-panel"><dl>{project.facts.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><p>大会概要は企画段階の予定です。</p><Character name="robot"/></Reveal>
    </div>
  </div></section>
}

export function Members() {
  return <section className="band" id="members"><div className="wrap">
    <Reveal><Label english="MEMBERS">メンバー</Label><h2>放課後調査班のメンバー</h2><p className="section-note">メンバーの写真とプロフィールは準備中です。</p></Reveal>
    <div className="member-grid">{members.map((member,i)=><Reveal className="member" key={i}>
      <div className="member-photo">{member.photo?<img src={member.photo} alt={member.name} loading="lazy"/>:<span aria-hidden="true" className="portrait"/>}</div>
      <p>{member.role}</p><h3>{member.name}</h3>
    </Reveal>)}</div>
  </div></section>
}

export function News() {
  return <section className="band news" id="news"><div className="wrap">
    <Reveal><Label english="JOURNAL / NEWS">活動記録・お知らせ</Label><h2>放課後の活動ノート</h2></Reveal>
    <div className="news-grid">{news.map((item,i)=><Reveal className="news-item" key={item.category}>
      <details><summary><span className={'news-category news-color-'+i}>{item.category}</span><small>{item.status}</small><strong>{item.title}</strong><span className="news-expand" aria-hidden="true"/></summary>
        <p>{item.content}</p>{item.href&&<a className="text-link" href={item.href}>大会概要<Arrow/></a>}
      </details>
    </Reveal>)}</div>
  </div></section>
}

export function Contact() {
  const dialog=useRef<HTMLDialogElement>(null)
  return <section className="band contact" id="contact"><div className="wrap">
    <Reveal><Label english="CONTACT">お問い合わせ</Label><h2>一緒に、放課後から<br/>世の中をちょっと<br className="mobile"/>面白くしませんか？</h2>
      <ul className="audiences">{['高校生','学校','企業','行政','地域団体'].map(label=><li key={label}>{label}</li>)}</ul>
      {contactUrl?<Button href={contactUrl}>お問い合わせ</Button>:<button type="button" className="button" onClick={()=>dialog.current?.showModal()}>お問い合わせ<Arrow/></button>}
    </Reveal>
    <div className="contact-crew">{crew.map(name=><div key={name}><Character name={name}/></div>)}</div>
    <dialog ref={dialog} aria-labelledby="contact-dialog-title"><h3 id="contact-dialog-title">お問い合わせ</h3><p>お問い合わせ窓口は準備中です。ご案内できるようになり次第、こちらに掲載します。</p><form method="dialog"><button type="submit" className="button secondary">閉じる</button></form></dialog>
  </div></section>
}

export function Footer({subpage=false}:{subpage?:boolean}) {
  return <footer><div className="wrap footer-inner"><a className="brand" href={subpage?'/':'#home'}><span className="lens" aria-hidden="true"/>放課後調査班</a><small>© 放課後調査班</small><a className="top-link" href={subpage?'/':'#home'}>{subpage?'ホーム':'ページの先頭へ'} <Arrow>↑</Arrow></a></div></footer>
}
