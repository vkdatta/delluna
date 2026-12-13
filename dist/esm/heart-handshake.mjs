export const name="heart-handshake";
export const id="dl_b36807da6a454a8abc5e";
export const url=new URL("../icons/symbols/ratings-favorites/heart-handshake/heart-handshake.svg?v=0787a1864b34ac4470e7afdd1419d620aed5b94a8a55d878935aa5217e5559a0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
