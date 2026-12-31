export const name="cup-soda";
export const id="dl_94f606495a0c448e9430";
export const url=new URL("../icons/food-drink/drinks/cup-soda/cup-soda.svg?v=d1c8bb326cfce9f8ccf8b3cbc0d7c84790dac06ca1866e4dc9f8ecab5654b61d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
