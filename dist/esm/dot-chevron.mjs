export const name="dot-chevron";
export const id="dl_2303184041d24c3aae14";
export const url=new URL("../icons/shapes/lines-dots-patterns/dot-chevron/dot-chevron.svg?v=f9fc8c8060183de8581a308d1b16ee940c67ae38da4fd222f4185b684084856e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
