export const name="mouse-left-click-bold";
export const id="dl_a504ab6ce66340958d9a";
export const url=new URL("../icons/devices/computers/mouse-left-click/mouse-left-click-bold.svg?v=f9ed64ee776c3ee81e5906dacbc97111773e391952dc69d17e514409f7734a97",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
