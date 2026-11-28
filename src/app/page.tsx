import Link from 'next/link';
import {brand} from '@/lib/brand';
import {products} from '@/data/products';
import {Can} from '@/components/can';
import {ProductCard} from '@/components/product-card';
export default function Home(){return <><section className="hero wrap"><div><span className="eyebrow">FOR THE GOOD DAYS TOGETHER.</span><h1>愛犬と過ごす時間に、<br/>乾杯を。</h1><p>散歩のあと、休日の午後、何気ないひととき。<br/>大好きな家族がそばにいる時間を、もう少し特別に。</p><Link className="cta" href="/products">Explore our beers <span aria-hidden>↗</span></Link></div><Can product={products[0]}/></section><section className="wrap section"><div className="section-heading"><div><span className="eyebrow">THE COLLECTION / 01</span><h2>Find your favorite.</h2></div><Link href="/products">すべての商品を見る →</Link></div><div className="product-grid">{products.map(p=><ProductCard key={p.slug} product={p}/>)}</div></section><section className="story"><div className="wrap"><span className="eyebrow">OUR STORY</span><h2>何気ない日こそ、<br/>大切な日。</h2><p>{brand.tagline} 愛犬家のためのクラフトビールを考えています。</p><Link href="/about">ブランドについて →</Link></div></section></>}
