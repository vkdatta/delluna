export const name="wifi-search";
export const id="dl_96418ec41265443b9124";
export const url=new URL("../icons/wifi-icons/wifi-search/wifi-search.svg?v=fd160112606acdc4b2f0d709a425e546950e154bd6460db481094a61fbe03044",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
