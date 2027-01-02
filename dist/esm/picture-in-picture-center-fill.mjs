export const name="picture-in-picture-center-fill";
export const id="dl_e268941b8457d615ad92";
export const url=new URL("../icons/media/images-gallery/picture-in-picture-center/picture-in-picture-center-fill.svg?v=43025949ab30ddb464028b63685ccca8ad9791915148e9a0ab288b53d5ac7fc8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
