export const name="tapas";
export const id="dl_6e6db1e3450cf715349b";
export const url=new URL("../icons/food-drink/food/tapas/tapas.svg?v=c3b46224d02cea93b2bf29d4e7f0955bc60e84a32c3181181639a0431563d563",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
