import {About, Activities, ClickBurst, Companion, Contact, Footer, Header, Hero, Marquee, Members, News, Project, ScrollUI, Splash, Steps} from './sections'
export default function Page() {
  return <>
    <Splash/><ScrollUI/><ClickBurst/><Companion/>
    <Header/>
    <main id="main"><Hero/><Marquee/><About/><Steps/><Activities/><Marquee reverse tone="purple"/><Project/><Members/><News/><Contact/></main>
    <Footer/>
  </>
}
