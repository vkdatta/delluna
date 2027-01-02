export const name="dining-fill";
export const id="dl_bf17fee64145703fc777";
export const url=new URL("../icons/food-drink/food/dining/dining-fill.svg?v=e906952b430f26358ec688fc68246827add99ddb123698400dacc1d2d5fa41e4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
