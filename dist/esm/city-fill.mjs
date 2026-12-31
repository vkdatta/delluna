export const name="city-fill";
export const id="dl_82e437fe2bc049c1a4f0";
export const url=new URL("../icons/maps-places/buildings/city/city-fill.svg?v=44debfb12c2870ead7c71655d021375a7b74563f86bd4c68ba831961dfa47381",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
