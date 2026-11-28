import {products} from '@/data/products';
import {ProductCard} from '@/components/product-card';
export default function Products(){return <section className="wrap section"><span className="eyebrow">CONCEPT COLLECTION</span><h1>Our beers.</h1><p>犬種とビアスタイルを組み合わせた開発中のコンセプトです。</p><div className="product-grid">{products.map(p=><ProductCard key={p.slug} product={p}/>)}</div></section>}
