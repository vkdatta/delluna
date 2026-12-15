export const name="wifi-exclamation";
export const id="dl_08386214c6ad4759b750";
export const url=new URL("../icons/wifi-icons/wifi-exclamation/wifi-exclamation.svg?v=ec7727329b22252a5ec20c2c5beda5ba98142fcfdc5a661cc2390ad617d982f4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
