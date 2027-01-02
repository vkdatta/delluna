export const name="radar-fill";
export const id="dl_7e31c19d2c2f95837945";
export const url=new URL("../icons/maps-places/locations-pins/radar/radar-fill.svg?v=947e0b03573ab32afa2647b653509a89494200c8ed8ed384dbf59f403eba4569",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
