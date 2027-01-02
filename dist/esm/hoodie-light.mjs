export const name="hoodie-light";
export const id="dl_08b4fd29aa8248b5a9c4";
export const url=new URL("../icons/leisure/fashion/hoodie/hoodie-light.svg?v=a2c6a8d2653033b0024ba103b04b6f28d779598cd2762a469fb6c015acb6e5dc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
