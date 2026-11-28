import Link from 'next/link';
import Image from 'next/image';
import {existsSync} from 'node:fs';
import {join} from 'node:path';
import {brand} from '@/lib/brand';
import {products} from '@/data/products';
import {Can} from '@/components/can';
import {ProductCard} from '@/components/product-card';
export default function Home(){const hasHero = existsSync(join(process.cwd(),'public','images','fv.png'));return <>{hasHero ? <section className="photo-hero" aria-labelledby="hero-title"><div className="photo-hero-image"><Image src="/images/fv.png" alt="毛布の上でくつろぐプードルと、KUNKUN BREWING のクラフトビール" fill preload sizes="100vw" /></div><div className="photo-hero-inner wrap"><div className="photo-hero-copy"><span className="eyebrow">CRAFT BEER FOR DOG LOVERS</span><h1 id="hero-title">愛犬と過ごす時間に、<br/>乾杯を。</h1><p>犬と過ごす、何気ない日々に。<br/>ごほうびのクラフトビールを。</p><Link className="cta" href="/products">商品を見る <span aria-hidden="true">→</span></Link></div></div></section> : <section className="hero wrap"><div><span className="eyebrow">FOR THE GOOD DAYS TOGETHER.</span><h1>愛犬と過ごす時間に、<br/>乾杯を。</h1><p>散歩のあと、休日の午後、何気ないひととき。<br/>大好きな家族がそばにいる時間を、もう少し特別に。</p><Link className="cta" href="/products">Explore our beers <span aria-hidden>↗</span></Link></div><Can product={products[0]}/></section>}<section className="wrap section"><div className="section-heading"><div><span className="eyebrow">THE COLLECTION / 01</span><h2>Find your favorite.</h2></div><Link href="/products">すべての商品を見る →</Link></div><div className="product-grid">{products.map(p=><ProductCard key={p.slug} product={p}/>)}</div></section><section className="story"><div className="wrap"><span className="eyebrow">OUR STORY</span><h2>何気ない日こそ、<br/>大切な日。</h2><p>{brand.tagline} 愛犬家のためのクラフトビールを考えています。</p><Link href="/about">ブランドについて →</Link></div></section></>}
