export const name="solo-dining";
export const id="dl_c5ad899ace45afa1143e";
export const url=new URL("../icons/food-drink/food/solo-dining/solo-dining.svg?v=245e877884e14bece8f52e34d1c7fdacd8253b4e5ecf07dc536cb1e535b33e9c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
