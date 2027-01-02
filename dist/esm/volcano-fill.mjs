export const name="volcano-fill";
export const id="dl_d71536f3875f94309c11";
export const url=new URL("../icons/nature/space-landscape-fire/volcano/volcano-fill.svg?v=95c15a2ab70a863e142b6ada157ba68ab19a6f51413ec7749293455c014d9c5a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
