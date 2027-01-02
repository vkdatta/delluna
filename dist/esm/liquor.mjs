export const name="liquor";
export const id="dl_9935ca7cf01cd4ac461e";
export const url=new URL("../icons/food-drink/drinks/liquor/liquor.svg?v=e430ba46ecc9629ecea3102a7262a4e0aab88c1385289cbf78d7bb6365be0aa1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
