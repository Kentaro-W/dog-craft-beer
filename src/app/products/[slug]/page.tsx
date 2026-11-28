import {notFound} from 'next/navigation';
import Link from 'next/link';
import {products,yen} from '@/data/products';
import {Can} from '@/components/can';
export function generateStaticParams(){return products.map(p=>({slug:p.slug}))}
export default async function Detail({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=products.find(x=>x.slug===slug);if(!p)notFound();return <section className="wrap section detail"><Can product={p}/><div><span className="eyebrow">CONCEPT / {p.style}</span><h1>{p.name}</h1><p>{p.breed} · {p.volumeMl}ml</p><p>{p.description}</p><h2>{yen(p.priceYen)} <small>参考価格（税込）</small></h2><button className="cta" disabled>販売準備中</button><p>商品仕様・価格は未確定です。</p><Link href="/products">← 商品一覧へ</Link></div></section>}
