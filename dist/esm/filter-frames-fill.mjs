export const name="filter-frames-fill";
export const id="dl_1ed4d831931b4e583cc8";
export const url=new URL("../icons/media/image-editing/filter-frames/filter-frames-fill.svg?v=407a66131951769c22cbc9ce7333c1d87e61246703ecf643d437c7ff2d0b4a98",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
