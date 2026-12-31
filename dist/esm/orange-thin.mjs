export const name="orange-thin";
export const id="dl_83c3cbbb3b3d48feb9f2";
export const url=new URL("../icons/food-drink/food/orange/orange-thin.svg?v=3088dd5a4f7cf1c2496c94cb59423425116d4edc1ea9a1dd143ced571868922b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
