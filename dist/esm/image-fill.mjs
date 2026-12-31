export const name="image-fill";
export const id="dl_0b92cf92957a473badb2";
export const url=new URL("../icons/media/images-gallery/image/image-fill.svg?v=4f4dbea3adfc054509fed7f8e0f7d50fbf716904e37fc55387d29018d15b52fd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
