export const name="picture-in-picture-small";
export const id="dl_6690a8baec4a40f9802f";
export const url=new URL("../icons/media/images-gallery/picture-in-picture-small/picture-in-picture-small.svg?v=2ff833a259135e38e64fc5b9559b9554966cb91b033a7ffd46290c31f1527db9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
