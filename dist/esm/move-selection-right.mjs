export const name="move-selection-right";
export const id="dl_300bc841374b07a19ed0";
export const url=new URL("../icons/arrows/move-resize/move-selection-right/move-selection-right.svg?v=7d332e68a03606768a9ef74d60bf3434ffd340051adea4a9c0fa9f0657b285fe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
