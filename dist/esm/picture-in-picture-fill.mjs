export const name="picture-in-picture-fill";
export const id="dl_c3340c6d4067fc81d916";
export const url=new URL("../icons/media/images-gallery/picture_in_picture/picture-in-picture/picture-in-picture-fill.svg?v=ce6a2a7ca57597232de7af802293241f9824dfd1bf3dfe75f0dfe2ce22c59966",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
