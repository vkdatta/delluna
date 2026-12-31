export const name="image-upscale";
export const id="dl_9b1d652745de496eb1a6";
export const url=new URL("../icons/media/images-gallery/image-upscale/image-upscale.svg?v=be31b178ef5c24d19ed36d373a2029d7f2addf8c00db59dfc7aa07e9d998f269",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
