export const name="chevrons-right-left";
export const id="dl_05275c933dfc4370b152";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-right-left/chevrons-right-left.svg?v=6e202d99ca8129ae1b54d1a7c32e9f71c4b9ea06e01f33a14ffa3223abeb81ab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
