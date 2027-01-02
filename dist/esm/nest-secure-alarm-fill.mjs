export const name="nest-secure-alarm-fill";
export const id="dl_4097747b76372fb4ce84";
export const url=new URL("../icons/smart-home/nest-devices/nest-secure-alarm/nest-secure-alarm-fill.svg?v=d26504637c1a0ed9795bfa1f9f01f7b92bfdd8e3993444b3c4431e32a1056523",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
