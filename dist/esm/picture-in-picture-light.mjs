export const name="picture-in-picture-light";
export const id="dl_c2abe6624fb241f6af20";
export const url=new URL("../icons/media/images-gallery/picture_in_picture/picture-in-picture/picture-in-picture-light.svg?v=6def345f07d0509cb1b92300b3d6b187e58d2f7f6684cecbdd9bb6a8e60cfff7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
