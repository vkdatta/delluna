export const name="wb-shade-fill";
export const id="dl_808d6eb51469b86d8bc0";
export const url=new URL("../icons/media/image-editing/wb-shade/wb-shade-fill.svg?v=933268c5fb010c9a8d1c521a2d723a637de8ca0de0c28068294be8538c804b0e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
