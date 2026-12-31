export const name="laptop-chromebook-fill";
export const id="dl_2a5f7b436e0f4f3dee8b";
export const url=new URL("../icons/devices/computers/laptop-chromebook/laptop-chromebook-fill.svg?v=d67bb980d65193d9c83ccb2aa0a79479212d5623be89f7050b7cb993db216512",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
