export const name="planet-light";
export const id="dl_6cf89efc13824d248ab4";
export const url=new URL("../icons/nature/space-landscape-fire/planet/planet-light.svg?v=1b2042cbb02733d5b1bb1cdfd1f53edfcb1d2aaa5611436fb4496e918b80b9ac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
