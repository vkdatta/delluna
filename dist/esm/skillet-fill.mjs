export const name="skillet-fill";
export const id="dl_f6fc02ef3bf27f4d3a5b";
export const url=new URL("../icons/food-drink/food/skillet/skillet-fill.svg?v=27bfb2aa0ad09b65e99b9543c7f396346e4a7e0066108ec8f9eef2a3aac1911d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
