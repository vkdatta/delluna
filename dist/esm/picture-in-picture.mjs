export const name="picture-in-picture";
export const id="dl_b5381790dd9c9611423e";
export const url=new URL("../icons/media/images-gallery/picture_in_picture/picture-in-picture/picture-in-picture.svg?v=e1ea867a029bede3dc53c31ab5fa4dd4c7c654a54c1b6597de9d1900d339afdd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
