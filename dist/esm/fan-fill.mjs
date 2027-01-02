export const name="fan-fill";
export const id="dl_8c016d27689d479084e6";
export const url=new URL("../icons/smart-home/climate-hvac/fan/fan-fill.svg?v=6a66255efddba20948e0705df568ed898a2379189e321b0fc6fbc2dc408ca04c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
