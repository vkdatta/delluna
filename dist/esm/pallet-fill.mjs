export const name="pallet-fill";
export const id="dl_9eb133bce9a1ec1524c3";
export const url=new URL("../icons/transport/traffic-roads-fuel/pallet/pallet-fill.svg?v=5555461183385d5f56f7e221715a166b5d4609c54a0b2efaa70a56d666c538ec",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
