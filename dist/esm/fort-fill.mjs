export const name="fort-fill";
export const id="dl_ae4b90897cfdd5a89979";
export const url=new URL("../icons/maps-places/buildings/fort/fort-fill.svg?v=fe3d22b1564713870d1a1e21c3191713598d35656cd27c1ef4f21581723ccedf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
