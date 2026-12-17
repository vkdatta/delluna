export const name="hub";
export const id="dl_c9e361cd2ecef764682a";
export const url=new URL("../icons/mobile/connectivity/hub/hub.svg?v=787983b7fbd346d1edbc2f7a436307fa9fb94b2f9844d1f68b60a0215e11a17d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
