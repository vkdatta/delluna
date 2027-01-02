export const name="landslide-fill";
export const id="dl_2c22083afebfe658aae2";
export const url=new URL("../icons/nature/hazards-disasters/landslide/landslide-fill.svg?v=f7a0a1ce3277d60637cc54836371c97fd989b81815f6ac1bb71d76028e63cc03",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
