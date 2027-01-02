export const name="mode-of-travel-fill";
export const id="dl_97b5ccce4ad4a9832c93";
export const url=new URL("../icons/leisure/travel-hospitality/mode-of-travel/mode-of-travel-fill.svg?v=4e890dd0fa6079947e6441d4301d7c0e0730f78b1748f0dd85cd0f77a5695980",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
