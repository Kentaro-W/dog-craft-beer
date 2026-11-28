import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Our Story',
  description: '世界は、少し急ぎすぎている。愛犬と過ごす時間に、乾杯を。',
};

export default function About() {
  return (
    <article className="brand-story">
      <header className="wrap brand-story-heading">
        <span className="eyebrow">OUR STORY</span>
        <h1>世界は、<br/>少し急ぎすぎている。</h1>
      </header>
      <div className="wrap brand-story-body">
        <p>もっと早く。もっと効率よく。<br/>昨日よりも、今日よりも、もっと先へ。</p>
        <p>いつの間にか、私たちは立ち止まることさえ<br className="story-desktop-break"/>忘れてしまったのかもしれません。</p>
        <p>そんな毎日の中で、<br/>何も求めず、ただそばにいてくれる存在がいる。</p>
        <p>仕事で何を成し遂げたかも、<br/>どれだけ立派な人間であるかも、関係ない。</p>
        <p>ただ、あなたが帰ってきたことを喜んでくれる。</p>
        <p className="brand-story-emphasis">私たちがこの子たちを大切にしているつもりで、<br className="story-desktop-break"/>実は、私たちの方が救われているのかもしれません。</p>
        <p>ビールを開けて、隣に座る。<br/>この子のぬくもりを感じながら、ゆっくりと流れる時間を楽しむ。</p>
        <p>そんな時間くらい、何かを成し遂げなくてもいい。</p>
        <p>KUNKUN BREWINGは、<br/>愛犬に救われ、愛犬を愛してやまない人たちと、<br className="story-desktop-break"/>人生を楽しむ時間を分かち合うためのクラフトビールブランドです。</p>
      </div>
      <footer className="brand-story-closing">
        <div className="wrap">
          <p className="story-signature" lang="en">Slow down.<br/>Stay close.</p>
          <p>少しゆっくり、もっとそばに。</p>
          <h2>愛犬と過ごす時間に、乾杯を。</h2>
          <Link className="cta" href="/products">商品コンセプトを見る <span aria-hidden="true">→</span></Link>
        </div>
      </footer>
    </article>
  );
}
