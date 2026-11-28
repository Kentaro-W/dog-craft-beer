export type Product = { slug: string; name: string; breed: string; style: string; description: string; priceYen: number; volumeMl: number; color: string; status: 'preview' };
export const products: Product[] = [
 {slug:'poodle',name:'Poodle',breed:'トイプードル',style:'Pale Ale',description:'穏やかな午後をイメージしたペールエールのコンセプト。',priceYen:880,volumeMl:330,color:'#ad6147',status:'preview'},
 {slug:'shiba',name:'Shiba',breed:'柴犬',style:'IPA',description:'散歩のあとのひと息をイメージしたIPAのコンセプト。',priceYen:880,volumeMl:330,color:'#7b8060',status:'preview'},
 {slug:'frenchie',name:'Frenchie',breed:'フレンチブルドッグ',style:'Wheat Ale',description:'のんびりした休日をイメージした小麦ビールのコンセプト。',priceYen:880,volumeMl:330,color:'#a78054',status:'preview'}
];
export const yen = (n:number) => new Intl.NumberFormat('ja-JP',{style:'currency',currency:'JPY'}).format(n);
