export const name="circle-half-duotone";
export const id="dl_bb53989c7a0f4ae18295";
export const url=new URL("../icons/shapes/basic-shapes/circle-half/circle-half-duotone.svg?v=962859eff2517923f1bca7aa255699b9056e898ea506acd31d21e9d4113312d8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
