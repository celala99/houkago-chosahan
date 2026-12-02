import {ClickBurst, Footer, Header, Project, ScrollUI} from '../sections'
export const metadata = {title:'高校生 × 大人 協働プレゼン大会｜放課後調査班'}
export default function PresentationPage() {
  return <><ScrollUI/><ClickBurst/><Header subpage/><main id="main" className="subpage"><Project detail/></main><Footer subpage/></>
}
