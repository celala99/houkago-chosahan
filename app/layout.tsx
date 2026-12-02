import '@fontsource-variable/noto-sans-jp'
import '@fontsource/zen-maru-gothic/900.css'
import '@fontsource/mochiy-pop-one/400.css'
import './site.css'
import type {ReactNode} from 'react'
export const metadata = {title:'放課後調査班｜放課後から、世の中をちょっと面白く。',description:'高校生と社会をつなぐ、放課後の実践チーム。'}
export default function Layout({children}:{children:ReactNode}) {
  return <html lang="ja"><body>{children}</body></html>
}
