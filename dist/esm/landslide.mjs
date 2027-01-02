export const name="landslide";
export const id="dl_cfd042123dd02fb3ca84";
export const url=new URL("../icons/nature/hazards-disasters/landslide/landslide.svg?v=e2bbcf10a859e6824d8bac582a30198010ca6c113cbefd0cc490ec980058f91f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
