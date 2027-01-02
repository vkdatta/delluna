export const name="rice-bowl";
export const id="dl_79292d3ea68a506582cb";
export const url=new URL("../icons/food-drink/food/rice-bowl/rice-bowl.svg?v=156f5903a6c4a2c9b59ce9fef2ccabf71498e4c0441ef1d530c6c1f3265715b4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
