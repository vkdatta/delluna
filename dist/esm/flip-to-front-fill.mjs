export const name="flip-to-front-fill";
export const id="dl_9a288c6d39a46d768c44";
export const url=new URL("../icons/arrows/swap-sync/flip-to-front/flip-to-front-fill.svg?v=fea950c2f3d378a786dbae365638825d3e8a245b7ddfa9ffb85dc1f7ac1af9fb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
