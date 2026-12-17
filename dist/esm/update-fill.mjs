export const name="update-fill";
export const id="dl_e7abbaf135f0dc421684";
export const url=new URL("../icons/arrows/swap-sync/update/update-fill.svg?v=748c72596a40dcdd238258f3661a699c3dc4fa657d0e76f6758d78454a570b7a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
