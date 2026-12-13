export const name="wifi-sync";
export const id="dl_09270cc7e55a47658a45";
export const url=new URL("../icons/mobile/wifi/wifi-sync/wifi-sync.svg?v=19ba75961f0e1e58b2cc3d7dbab140e5cdf47f260dc7b26f38247ef574af6a90",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
