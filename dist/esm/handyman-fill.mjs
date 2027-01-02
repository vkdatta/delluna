export const name="handyman-fill";
export const id="dl_7ea02b0b5d504c447682";
export const url=new URL("../icons/tools-energy/hand-tools/handyman/handyman-fill.svg?v=fa5caf946d0ff6db615c45f0b3a223289a8ccc4fa9c64933ddf789d9ab117918",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
