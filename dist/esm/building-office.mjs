export const name="building-office";
export const id="dl_85a08f01773e4f67a094";
export const url=new URL("../icons/maps-places/buildings/building-office/building-office.svg?v=7e9122694d519b36e94c10b90456255de15f1cb3b0b9cdb19a50e04d5ec6472d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
