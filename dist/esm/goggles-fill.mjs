export const name="goggles-fill";
export const id="dl_5dce8a3e1d4a4ae6b486";
export const url=new URL("../icons/devices/tablets-wearables/goggles/goggles-fill.svg?v=9660c0a7f8de5bcade8748fb6372cb47d323a973886d33f7fc6a1c3372901cb6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
