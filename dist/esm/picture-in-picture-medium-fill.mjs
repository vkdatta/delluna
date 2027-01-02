export const name="picture-in-picture-medium-fill";
export const id="dl_902bbc9aa0b485ccc25b";
export const url=new URL("../icons/media/images-gallery/picture-in-picture-medium/picture-in-picture-medium-fill.svg?v=3ddcb34ab9c21fa5198e69957ad1dda2002c0e936fab32682299135c5fea7778",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
