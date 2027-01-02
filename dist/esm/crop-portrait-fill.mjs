export const name="crop-portrait-fill";
export const id="dl_d60321a48917dcfb2a15";
export const url=new URL("../icons/media/image-editing/crop-portrait/crop-portrait-fill.svg?v=25107792774ddce31f14265e2b7faa365c03fc0fe6d2ae5a895c0e9881f1f98d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
