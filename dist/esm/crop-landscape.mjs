export const name="crop-landscape";
export const id="dl_e53b8d1c4c49afa281ed";
export const url=new URL("../icons/media/image-editing/crop-landscape/crop-landscape.svg?v=26df05e31e329d0e1d51c489fde7e68c707350b11c906c448560d27220c2ea44",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
