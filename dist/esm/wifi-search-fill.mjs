export const name="wifi-search-fill";
export const id="dl_b2f72c6835b14541bb02";
export const url=new URL("../icons/wifi-icons/wifi-search/wifi-search-fill.svg?v=ca0ab0b1a83bc432b092773802e1bd1daf06a67a47482f8127da38c169ff76ad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
