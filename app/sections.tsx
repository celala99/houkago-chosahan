'use client'
import {AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue} from 'framer-motion'
import {useEffect, useRef, useState} from 'react'
import {activities, companionLines, companionTalk, contactUrl, members, nav, news, project, sectionIds, steps, ticker} from './data'
import {Arrow, Button, Character, CountText, Heading, Label, Magnetic, Reveal, Tilt, Wave, vars, type CharacterName} from './ui'

const crew: CharacterName[] = ['hokagon','cat','robot','dog']

/* ------------------------------------------------------------------ */
/* 起動演出（CSSのみ。JSが動かなくても自動で消える）                    */
/* ------------------------------------------------------------------ */
export function Splash() {
  return <div className="splash" aria-hidden="true">
    <div className="splash-inner">
      <span className="lens splash-lens"/>
      <p>{'放課後調査班'.split('').map((c,i)=><span key={i} style={vars({'--i':i})}>{c}</span>)}</p>
      <small>調査、開始。</small>
    </div>
  </div>
}

/* ------------------------------------------------------------------ */
/* スクロール進捗バー・サイドドット・クリック演出                       */
/* ------------------------------------------------------------------ */
const dotLabels: Record<string,string> = {home:'トップ', about:'私たちについて', steps:'5つのステップ', activities:'活動', project:'プロジェクト', members:'メンバー', news:'お知らせ', contact:'お問い合わせ'}

export function ScrollUI() {
  const {scrollYProgress} = useScroll()
  const scaleX = useSpring(scrollYProgress,{stiffness:120,damping:24,mass:.4})
  const [active,setActive] = useState('home')
  useEffect(()=>{
    const els = sectionIds.map(id=>document.getElementById(id)).filter(Boolean) as HTMLElement[]
    if (!els.length) return
    const io = new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting) setActive(e.target.id)}),{rootMargin:'-45% 0px -50% 0px'})
    els.forEach(el=>io.observe(el))
    return ()=>io.disconnect()
  },[])
  return <>
    <motion.div className="progress" style={{scaleX}} aria-hidden="true"/>
    <nav className="side-dots" aria-label="セクション移動">
      {sectionIds.map(id=><a href={'#'+id} key={id} className={active===id?'on':''} aria-label={dotLabels[id]} aria-current={active===id?'true':undefined}><span>{dotLabels[id]}</span><i/></a>)}
    </nav>
  </>
}

const burstColors = ['#ffdb52','#5232bb','#74d5ef','#ff8fc7','#7bd88f']
export function ClickBurst() {
  const [bursts,setBursts] = useState<{id:number;x:number;y:number}[]>([])
  useEffect(()=>{
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let n = 0
    const on = (e:PointerEvent) => {
      const id = ++n
      setBursts(b=>[...b.slice(-5),{id,x:e.clientX,y:e.clientY}])
      setTimeout(()=>setBursts(b=>b.filter(v=>v.id!==id)),800)
    }
    window.addEventListener('pointerdown',on)
    return ()=>window.removeEventListener('pointerdown',on)
  },[])
  return <div className="bursts" aria-hidden="true">{bursts.map(b=><div key={b.id} className="burst" style={{left:b.x,top:b.y}}>
    {Array.from({length:9},(_,i)=><i key={i} style={vars({'--a':(i*40+((b.id*17)%40))+'deg','--c':burstColors[i%burstColors.length],'--d':(36+(i%3)*14)+'px'})}>{i%3===0?'✦':i%3===1?'✳':'●'}</i>)}
  </div>)}</div>
}

/* ------------------------------------------------------------------ */
/* 追従マスコット（セクションごとに交代してしゃべる）                   */
/* ------------------------------------------------------------------ */
const companionChar: Record<string,CharacterName> = {home:'hokagon', about:'cat', steps:'hokagon', activities:'dog', project:'robot', members:'cat', news:'robot', contact:'dog'}

export function Companion() {
  const [section,setSection] = useState('home')
  const [shown,setShown] = useState(false)
  const [bubble,setBubble] = useState<string|null>(null)
  const [hop,setHop] = useState(0)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const talk = (text:string,ms=4200) => {
    setBubble(text)
    clearTimeout(timer.current)
    timer.current = setTimeout(()=>setBubble(null),ms)
  }
  useEffect(()=>{
    const els = sectionIds.map(id=>document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting) setSection(e.target.id)}),{rootMargin:'-45% 0px -50% 0px'})
    els.forEach(el=>io.observe(el))
    const onScroll = () => setShown(window.scrollY>window.innerHeight*.7)
    onScroll()
    window.addEventListener('scroll',onScroll,{passive:true})
    return ()=>{io.disconnect();window.removeEventListener('scroll',onScroll);clearTimeout(timer.current)}
  },[])
  useEffect(()=>{if(shown && companionLines[section]) talk(companionLines[section])},[section,shown]) // eslint-disable-line react-hooks/exhaustive-deps
  const visible = shown && section!=='contact'
  const char = companionChar[section] ?? 'hokagon'
  return <div className={'companion'+(visible?' visible':'')} aria-live="polite">
    <AnimatePresence>
      {visible && bubble && <motion.p key={bubble} className="companion-bubble" initial={{opacity:0,scale:.4,y:14}} animate={{opacity:1,scale:1,y:0}} exit={{opacity:0,scale:.6,y:8}} transition={{type:'spring',stiffness:360,damping:18}}>{bubble}</motion.p>}
    </AnimatePresence>
    <button type="button" className="companion-body" onClick={()=>{setHop(h=>h+1);talk(companionTalk[Math.floor(Math.random()*companionTalk.length)],2800)}} aria-label="マスコットに話しかける" tabIndex={visible?0:-1}>
      <span className="companion-hop" key={hop}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={char} className="companion-img" initial={{scale:0,rotate:-25}} animate={{scale:1,rotate:0}} exit={{scale:0,rotate:20}} transition={{type:'spring',stiffness:380,damping:15}}><Character name={char} lazy={false}/></motion.span>
        </AnimatePresence>
      </span>
    </button>
  </div>
}

function MailIcon() {
  return <svg className="mail-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="3" fill="currentColor"/><path d="M4 7.5l8 6 8-6" fill="none" stroke="#5232bb" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
}

/* ------------------------------------------------------------------ */
/* ヘッダー（下スクロールで隠れ、上スクロールで戻る）                    */
/* ------------------------------------------------------------------ */
export function Header({subpage=false}:{subpage?:boolean}) {
  const [open,setOpen] = useState(false)
  const [scrolled,setScrolled] = useState(false)
  const [hidden,setHidden] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const last = useRef(0)
  const [active,setActive] = useState('home')
  useEffect(()=>{
    if (subpage) return
    const els = nav.map(([id])=>document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting) setActive(e.target.id)}),{rootMargin:'-45% 0px -50% 0px'})
    els.forEach(el=>io.observe(el))
    return ()=>io.disconnect()
  },[subpage])
  useEffect(()=>{
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y>12)
      setHidden(h=>y>360 && y>last.current+2 ? true : y<last.current-2 || y<=360 ? false : h)
      last.current = y
    }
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
  return <header className={'header'+(scrolled?' scrolled':'')+(open?' opened':'')+(hidden&&!open?' away':'')}>
    <a href="#main" className="skip">本文へ移動</a>
    <div className="header-inner">
      <a className="brand brand-logo-link" href={subpage?'/':'#home'} onClick={()=>setOpen(false)} aria-label="放課後調査班 トップへ">
        <img className="brand-logo" src="/logo/houkago-logo.webp" alt="放課後調査班" width={937} height={603} decoding="async"/>
      </a>
      <button className="menu-toggle" type="button" ref={toggle} onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="site-nav" aria-label={open?'メニューを閉じる':'メニューを開く'}><span/><span/></button>
      <nav id="site-nav" className={open?'expanded':''} aria-label="メインナビゲーション">
        {nav.map(([id,label],i)=><a className={(id==='contact'?'nav-contact':'')+(!subpage&&active===id&&id!=='contact'?' active':'')} aria-current={!subpage&&active===id?'true':undefined} href={(subpage?'/':'')+'#'+id} key={id} style={vars({'--n':i})} onClick={()=>setOpen(false)}>{id==='contact'&&<MailIcon/>}{label}</a>)}
        <div className="menu-mascot"><Character name="hokagon"/></div>
      </nav>
    </div>
  </header>
}

/* ------------------------------------------------------------------ */
/* ヒーロー（コピー・ボタン・キャラ画像・背景はすべて別要素）            */
/* ------------------------------------------------------------------ */
function Trail() {
  const reduce = useReducedMotion()
  return <svg className="trail" viewBox="0 0 1136 898" aria-hidden="true">
    <motion.path d="M6 690C150 800 390 790 600 585S930 300 1085 345" initial={reduce?false:{pathLength:0}} animate={{pathLength:1}} transition={{duration:1.8,delay:2.0,ease:'easeInOut'}}/>
    <motion.path d="M1038 298L1090 346L1030 372" initial={reduce?false:{pathLength:0}} animate={{pathLength:1}} transition={{duration:.4,delay:3.6}}/>
  </svg>
}

const heroSparks = [
  {c:'✦',l:'3%',t:'30%',s:4.2,d:0,k:'y'},{c:'✦',l:'44%',t:'1%',s:3,d:.7,k:'y'},{c:'✳',l:'93%',t:'52%',s:3.2,d:1.2,k:'p'},
  {c:'✦',l:'86%',t:'90%',s:3.6,d:.3,k:'y'},{c:'✧',l:'18%',t:'6%',s:4,d:1.6,k:'s'},{c:'✦',l:'62%',t:'93%',s:2.6,d:.9,k:'y'},
]
const heroDots = [
  {l:'8%',t:'12%',s:3.6,d:.2},{l:'95%',t:'24%',s:2.2,d:.8},{l:'-1%',t:'62%',s:2.6,d:1.1},{l:'74%',t:'3%',s:1.8,d:1.5},
]

export function Hero() {
  const mx = useMotionValue(0), my = useMotionValue(0)
  const area = useRef<HTMLElement>(null)
  const {scrollYProgress} = useScroll({target:area,offset:['start start','end start']})
  const lift = useTransform(scrollYProgress,[0,1],[0,-70])
  const fade = useTransform(scrollYProgress,[0,.8],[1,0])
  const px = useSpring(useTransform(mx,[-.5,.5],[16,-16]),{stiffness:70,damping:14})
  const py = useSpring(useTransform(my,[-.5,.5],[10,-10]),{stiffness:70,damping:14})
  useEffect(()=>{
    if (!matchMedia('(pointer: fine)').matches) return
    const on = (e:PointerEvent) => {mx.set(e.clientX/window.innerWidth-.5);my.set(e.clientY/window.innerHeight-.5)}
    window.addEventListener('pointermove',on)
    return ()=>window.removeEventListener('pointermove',on)
  },[mx,my])
  return <section className="hero" id="home" ref={area}>
    <div className="hero-grid">
      <div className="hero-copy">
        <div className="hero-heading">
          <p className="hero-kicker"><span>HOUKAGO CHOSAHAN</span></p>
          <h1 aria-label="放課後から、世の中をちょっと面白く。">
            <span className="h1-line" aria-hidden="true"><span className="h1-in" style={vars({'--d':'.1s'})}>放課後から、</span></span>
            <span className="h1-line l2" aria-hidden="true"><span className="h1-in" style={vars({'--d':'.24s'})}>世の中を<span className="chotto-gap"><span className="chotto">ちょっと</span></span><span className="menboku">面白く。</span></span></span>
          </h1>
        </div>
        <div className="hero-text">
          <p>高校生と社会をつなぐ、<br/>放課後の実践チーム。</p>
          <Button href="#about" yellow>私たちについて詳しく</Button>
        </div>
      </div>
      <motion.div className="hero-visual" style={{y:lift,opacity:fade}}>
        <div className="hero-blob" aria-hidden="true"/>
        <Trail/>
        {heroDots.map((d,i)=><span className="hero-dot" aria-hidden="true" key={i} style={vars({left:d.l,top:d.t,'--s':d.s+'cqw','--d':d.d+'s'})}/>)}
        {heroSparks.map((s,i)=><span className={'hero-spark '+s.k} aria-hidden="true" key={i} style={vars({left:s.l,top:s.t,'--s':s.s+'cqw','--d':s.d+'s'})}>{s.c}</span>)}
        <motion.div className="hero-crew" style={{x:px,y:py}}>
          <div className="hero-pop"><div className="float"><img src="/hero/crew.webp" alt="ホカゴン、猫探偵、ロボ丸、ピンクの犬の4体が並んで歩いている" width={979} height={898} loading="eager" decoding="async" draggable={false}/></div></div>
        </motion.div>
      </motion.div>
      <a href="#about" className="hero-scroll"><span aria-hidden="true">↓</span> SCROLL</a>
    </div>
    <div className="hero-wave" aria-hidden="true">
      <svg className="back" viewBox="0 0 2880 140" preserveAspectRatio="none"><path d="M0 60C240 0 480 0 720 60S1200 120 1440 60C1680 0 1920 0 2160 60S2640 120 2880 60V140H0Z"/></svg>
      <svg className="front" viewBox="0 0 2880 140" preserveAspectRatio="none"><path d="M0 84C240 30 480 30 720 84S1200 138 1440 84C1680 30 1920 30 2160 84S2640 138 2880 84V140H0Z"/></svg>
    </div>
  </section>
}

/* ------------------------------------------------------------------ */
/* 流れる帯                                                            */
/* ------------------------------------------------------------------ */
export function Marquee({reverse=false,tone='yellow'}:{reverse?:boolean;tone?:'yellow'|'purple'}) {
  const marks = ['✦','✳','●']
  const row = (hidden:boolean) => <ul aria-hidden={hidden||undefined}>{[...ticker,...ticker].map((w,i)=><li key={i}>{w}<b>{marks[i%3]}</b></li>)}</ul>
  return <div className={'marquee '+tone+(reverse?' reverse':'')} role="presentation"><div className="marquee-track">{row(false)}{row(true)}</div></div>
}

/* ------------------------------------------------------------------ */
/* About（スクロールで文字が染まる）                                    */
/* ------------------------------------------------------------------ */
function InkChar({c,i,n,p}:{c:string;i:number;n:number;p:MotionValue<number>}) {
  const o = useTransform(p,[i/n,Math.min(1,(i+4)/n)],[.2,1])
  return <motion.span style={{opacity:o}}>{c}</motion.span>
}

function InkText({text,className=''}:{text:string;className?:string}) {
  const ref = useRef<HTMLParagraphElement>(null)
  const {scrollYProgress} = useScroll({target:ref,offset:['start 0.85','end 0.5']})
  const chars = Array.from(text)
  return <p className={className} ref={ref} aria-label={text}><span aria-hidden="true">{chars.map((c,i)=><InkChar key={i} c={c} i={i} n={chars.length} p={scrollYProgress}/>)}</span></p>
}

export function About() {
  const area = useRef<HTMLElement>(null)
  const {scrollYProgress} = useScroll({target:area,offset:['start end','end start']})
  const reduce = useReducedMotion()
  const y = useTransform(scrollYProgress,[0,1],[40,-40])
  const rot = useTransform(scrollYProgress,[0,1],[-14,14])
  return <section id="about" className="about band" ref={area}>
    <div className="wrap">
      <div className="about-grid">
        <div>
          <Reveal><Label english="ABOUT">私たちについて</Label></Reveal>
          <Heading lines={['高校生と社会をつなぐ、','放課後の実践チーム。']}/>
          <InkText className="ink-text" text="放課後調査班は、高校生の「やってみたい！」を地域・企業・行政などの社会とつなぎ、実践につなげるチームです。調べて、会いに行って、動いて、伝える。放課後の時間が、世の中をちょっと面白くします。"/>
        </div>
        <div className="about-art">
          <motion.div className="about-badge" style={reduce?{}:{rotate:rot}} aria-hidden="true">
            <svg viewBox="0 0 160 160"><defs><path id="circle" d="M80 80m-62 0a62 62 0 1 1 124 0a62 62 0 1 1-124 0"/></defs><text><textPath href="#circle">HOUKAGO ✦ CHOSAHAN ✦ HOUKAGO ✦ CHOSAHAN ✦</textPath></text></svg>
          </motion.div>
          <motion.span className="about-q" style={reduce?{}:{y}} aria-hidden="true">?</motion.span>
          <Tilt className="about-cat"><Character name="cat"/></Tilt>
        </div>
      </div>
    </div>
  </section>
}

/* ------------------------------------------------------------------ */
/* 5つのステップ（PCは横スクロールにピン留め）                          */
/* ------------------------------------------------------------------ */
export function Steps() {
  const wrap = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [pin,setPin] = useState(false)
  const [dist,setDist] = useState(0)
  useEffect(()=>{
    const mq = matchMedia('(min-width: 1021px)')
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const measure = () => {
      const on = mq.matches && !reduce.matches
      setPin(on)
      if (on && track.current) setDist(Math.max(0,track.current.scrollWidth-window.innerWidth))
    }
    measure()
    window.addEventListener('resize',measure)
    return ()=>window.removeEventListener('resize',measure)
  },[pin])
  const {scrollYProgress} = useScroll({target:wrap,offset:['start start','end end']})
  const x = useTransform(scrollYProgress,[0,1],[0,-dist])
  const bar = useSpring(scrollYProgress,{stiffness:140,damping:26,mass:.3})
  return <section id="steps" className={'steps-wrap'+(pin?' pinned':'')} ref={wrap} style={pin?{height:`calc(${dist}px + 100vh)`}:undefined}>
    <Wave/>
    <div className="steps-stick">
      <div className="wrap steps-head">
        <Reveal><Label english="HOW WE MOVE">活動のながれ</Label></Reveal>
        <Heading lines={['調べて、つながって、','伝える。']}/>
        {pin&&<div className="steps-meter" aria-hidden="true"><motion.i style={{scaleX:bar}}/><span>スクロールで進む →</span></div>}
      </div>
      <motion.div className="steps-track" ref={track} style={pin?{x}:undefined} tabIndex={pin?undefined:0} aria-label="活動のながれ（横にスクロールできます）">
        {steps.map((s,i)=><article className={'step-card c'+i} key={s.word}>
          <span className="step-no" aria-hidden="true">0{i+1}</span>
          <p className="step-en">{s.en}</p>
          <h3>{s.word}</h3>
          <p className="step-text">{s.text}</p>
          <div className="step-char"><Character name={s.character}/></div>
        </article>)}
        <div className="step-end" aria-hidden="true"><span>✦</span><p>そして、<br/>また調べる。</p></div>
      </motion.div>
    </div>
  </section>
}

/* ------------------------------------------------------------------ */
/* 活動                                                                */
/* ------------------------------------------------------------------ */
export function Activities() {
  return <section className="band activities" id="activities"><Wave/><div className="wrap">
    <Reveal><Label english="WHAT WE DO">活動</Label></Reveal>
    <Heading lines={['放課後から、','できること。']}/>
    <div className="activity-grid">{activities.map((activity,i)=><Reveal key={activity.kind} className={'activity '+activity.kind} delay={i*.12}>
      <Tilt className="tilt">
        <div className="activity-visual"><i aria-hidden="true">{activity.kind==='stage'?'✦':'✳'}</i><Character name={activity.character}/></div>
        <div className="activity-copy"><h3>{activity.title.map(line=><span key={line}>{line}</span>)}</h3><p>{activity.description}</p><a href={activity.href} className="text-link">{activity.link}<Arrow/></a></div>
      </Tilt>
    </Reveal>)}</div>
  </div></section>
}

/* ------------------------------------------------------------------ */
/* プロジェクト                                                        */
/* ------------------------------------------------------------------ */
export function Project({detail=false}:{detail?:boolean}) {
  const Title = detail?'h1':'h2'
  const area = useRef<HTMLElement>(null)
  const {scrollYProgress} = useScroll({target:area,offset:['start end','end start']})
  const bigX = useTransform(scrollYProgress,[0,1],['6%','-22%'])
  return <section id="project" className="band project" ref={area}><div className="project-bg" aria-hidden="true"><motion.span style={{x:bigX}}>2027.09 2027.09 2027.09</motion.span></div><div className="wrap">
    <Reveal><Label english="PROJECT">{detail?'大会案内':'進行中のプロジェクト'}</Label></Reveal>
    <div className="project-grid">
      <Reveal>
        <span className="project-status"><i/>開催に向けて準備中</span>
        <Title className="project-title">高校生 × 大人<br/>協働プレゼン大会</Title>
        <p className="project-date"><strong>{project.date}</strong> 開催予定</p>
        <p className="body-copy">高校生と地域・企業・行政などの大人が一緒に活動し、同じステージで成果を発表します。</p>
        {detail?<Button href="/#project" secondary>トップに戻る</Button>:<Button href={project.link}>詳しく見る</Button>}
      </Reveal>
      <Reveal className="facts-panel" delay={.15}><dl>{project.facts.map(([label,value])=><div key={label}><dt>{label}</dt><dd><CountText value={value}/></dd></div>)}</dl><p>大会概要は企画段階の予定です。</p><div className="facts-robot"><Character name="robot"/></div></Reveal>
    </div>
  </div></section>
}

/* ------------------------------------------------------------------ */
/* メンバー                                                            */
/* ------------------------------------------------------------------ */
export function Members() {
  return <section className="band members" id="members"><Wave/><div className="wrap">
    <Reveal><Label english="MEMBERS">メンバー</Label></Reveal>
    <Heading lines={['放課後調査班の','メンバー']}/>
    <Reveal><p className="section-note">メンバーの写真とプロフィールは準備中です。</p></Reveal>
    <div className="member-grid">{members.map((member,i)=><Reveal className="member" key={i} delay={i*.09}>
      <div className="member-photo">{member.photo?<img src={member.photo} alt={member.name} loading="lazy"/>:<span aria-hidden="true" className="portrait"/>}<em aria-hidden="true">?</em></div>
      <p>{member.role}</p><h3>{member.name}</h3>
    </Reveal>)}</div>
  </div></section>
}

/* ------------------------------------------------------------------ */
/* お知らせ                                                            */
/* ------------------------------------------------------------------ */
export function News() {
  return <section className="band news" id="news"><div className="wrap">
    <Reveal><Label english="JOURNAL / NEWS">活動記録・お知らせ</Label></Reveal>
    <Heading lines={['放課後の','活動ノート']}/>
    <div className="news-grid">{news.map((item,i)=><Reveal className="news-item" key={item.category} delay={i*.08}>
      <details><summary><span className={'news-category news-color-'+i}>{item.category}</span><small>{item.status}</small><strong>{item.title}</strong><span className="news-expand" aria-hidden="true"/></summary>
        <p>{item.content}</p>{item.href&&<a className="text-link" href={item.href}>大会概要<Arrow/></a>}
      </details>
    </Reveal>)}</div>
  </div></section>
}

/* ------------------------------------------------------------------ */
/* お問い合わせ                                                        */
/* ------------------------------------------------------------------ */
export function Contact() {
  const dialog = useRef<HTMLDialogElement>(null)
  return <section className="band contact" id="contact"><Wave/><div className="wrap">
    <Reveal><Label english="CONTACT">お問い合わせ</Label></Reveal>
    <Heading lines={['一緒に、放課後から','世の中をちょっと','面白くしませんか？']}/>
    <Reveal>
      <ul className="audiences">{['高校生','学校','企業','行政','地域団体'].map(label=><li key={label}>{label}</li>)}</ul>
      {contactUrl?<Button href={contactUrl}>お問い合わせ</Button>:<Magnetic><button type="button" className="button" onClick={()=>dialog.current?.showModal()}><span className="button-bg" aria-hidden="true"/><span className="button-text">お問い合わせ<Arrow/></span></button></Magnetic>}
    </Reveal>
    <div className="contact-crew">{crew.map((name,i)=><motion.div key={name} initial={{y:90,opacity:0}} whileInView={{y:0,opacity:1}} viewport={{once:true,amount:.3}} transition={{type:'spring',stiffness:200,damping:13,delay:.1+i*.12}}><div className="crew-bob" style={{animationDelay:(i*.4)+'s'}}><Character name={name}/></div></motion.div>)}</div>
    <dialog ref={dialog} aria-labelledby="contact-dialog-title"><h3 id="contact-dialog-title">お問い合わせ</h3><p>お問い合わせ窓口は準備中です。ご案内できるようになり次第、こちらに掲載します。</p><form method="dialog"><button type="submit" className="button secondary"><span className="button-text">閉じる</span></button></form></dialog>
  </div></section>
}

export function Footer({subpage=false}:{subpage?:boolean}) {
  return <footer>
    <div className="footer-word" aria-hidden="true"><span>放課後調査班</span></div>
    <div className="wrap footer-inner"><a className="brand" href={subpage?'/':'#home'}><span className="lens" aria-hidden="true"/>放課後調査班</a><small>© 放課後調査班</small><a className="top-link" href={subpage?'/':'#home'}>{subpage?'ホーム':'ページの先頭へ'} <Arrow>↑</Arrow></a></div>
  </footer>
}
