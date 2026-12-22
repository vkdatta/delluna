export const name="device-rotate";
export const id="dl_6c8b5a0ef6e54aa7a548";
export const url=new URL("../icons/arrows/swap-sync/device-rotate/device-rotate.svg?v=5f106d3bc0521fbb1dbfeb266382a7553174b88c1443d7d933d4332845210b33",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
