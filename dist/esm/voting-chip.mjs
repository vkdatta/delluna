export const name="voting-chip";
export const id="dl_aeffe9fb3405606b792e";
export const url=new URL("../icons/devices/hardware-components/voting-chip/voting-chip.svg?v=427d4017714623d8b520605ad7c075e74fadfaab4f3b8c496667594765e24e6d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
