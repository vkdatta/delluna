export const name="crop-5-4-fill";
export const id="dl_15c01b8a7d57b705239e";
export const url=new URL("../icons/media/image-editing/crop-5-4/crop-5-4-fill.svg?v=b7f7b6bf6923f19622b1dc8143ac1281f2f7fb0829f5ebadf595d43f059d3137",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
