import Link from 'next/link';
import {Can} from './can';
import {yen,type Product} from '@/data/products';
export function ProductCard({product}:{product:Product}) {
return <article><Link className="product-link" href={'/products/'+product.slug}><Can product={product}/><div className="product-info"><div><span className="eyebrow">{product.style}</span><h3>{product.name}</h3><p>{product.breed}</p></div><span>{yen(product.priceYen)} <small>参考価格</small></span></div></Link></article>
}
