export const name="graphics-card-bold";
export const id="dl_95c5d90b5e394155a4e1";
export const url=new URL("../icons/finance-commerce/payments-cards/graphics-card/graphics-card-bold.svg?v=2ce58da21f9128b2d9ac38c12ea41598c70a5650dfc869931bb037d0ca11d2b8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
