export const name="nutrition-fill";
export const id="dl_38003ba1e84ff9308d31";
export const url=new URL("../icons/food-drink/food/nutrition/nutrition-fill.svg?v=a25a5e3f142bf77e2db56704edac6bfda544c7d0855bd216ce6fb669af832097",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
