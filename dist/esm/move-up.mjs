export const name="move-up";
export const id="dl_97651828110d4c5a8285";
export const url=new URL("../icons/arrows/move-resize/move-up/move-up.svg?v=7f589954eec0ac71139d57deff377e19d978e300913cb837419968be846fde66",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
