export const name="crop-2-3";
export const id="dl_de913ad2b936458aa013";
export const url=new URL("../icons/media/image-editing/crop-2-3/crop-2-3.svg?v=9a117c439bb6bb1348d8fc27258816608275db6a1860f8b0492929b12c8e4d33",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
