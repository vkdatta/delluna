export const name="energy-program-time-used";
export const id="dl_aa53f065e46edeb255a3";
export const url=new URL("../icons/tools-energy/power-electricity/energy-program-time-used/energy-program-time-used.svg?v=97395d8fe6e12f5a8e7e5c7ad9daf24b9d84a8246a8b3f6b48b74b15717708c0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
