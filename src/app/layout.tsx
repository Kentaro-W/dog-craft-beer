import type {Metadata} from 'next';
import Link from 'next/link';
import {brand} from '@/lib/brand';
import './globals.css';
export const metadata:Metadata={title:{default:brand.name+' | Concept Store',template:'%s | '+brand.name},description:brand.tagline,robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}){
return <html lang="ja"><body><div className="notice">CONCEPT STORE — 開発中・販売準備中</div><header className="header wrap"><Link className="wordmark" href="/">{brand.name}<small>GOOD DAYS WITH DOGS.</small></Link><nav aria-label="メインナビゲーション"><Link href="/products">Beers</Link><Link href="/about">Our Story</Link><Link href="/cart">Bag</Link></nav></header><main>{children}</main><footer className="footer"><div className="wrap"><strong>{brand.name}</strong><p>20歳未満の飲酒は法律で禁止されています。犬にはビールを与えないでください。</p><small>ブランド・商品・価格は開発中の仮案です。現在販売は行っていません。</small></div></footer></body></html>
}
