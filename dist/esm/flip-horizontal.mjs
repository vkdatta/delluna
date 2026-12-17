export const name="flip-horizontal";
export const id="dl_76882969591e49cfb450";
export const url=new URL("../icons/arrows/swap-sync/flip-horizontal/flip-horizontal.svg?v=293e179c9266c4d23bf29753d88bbb1ef72c30bb6724bd5926b542d5d7421d89",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
