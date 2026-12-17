export const name="knife-bold";
export const id="dl_3cbf4fc8e730417483fb";
export const url=new URL("../icons/food-drink/food/knife/knife-bold.svg?v=bdef0448432a99bb1b30c56be761d49c2dae61b3e0c6dcb194106ff528c5961d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
