export const name="liquor-fill";
export const id="dl_439cc01d6152d157cd92";
export const url=new URL("../icons/food-drink/drinks/liquor/liquor-fill.svg?v=a36ef2a2c1fc5b187025bb802e566b27956115bc64e40985bd21125d70b910cf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
