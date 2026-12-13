export const name="arrows-down-up-duotone";
export const id="dl_e979a4e29c3c4ea5ba28";
export const url=new URL("../icons/arrows/swap-sync/arrows-down-up/arrows-down-up-duotone.svg?v=fb71847fd5347048f89dbb283c84d73df4a16bbc577897f1bc90e159838c9ed7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
