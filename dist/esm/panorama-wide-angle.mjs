export const name="panorama-wide-angle";
export const id="dl_24964dfc5d0819c01fe4";
export const url=new URL("../icons/media/images-gallery/panorama-wide-angle/panorama-wide-angle.svg?v=0cede210ef7eaa257b594a873baa9712d56f31a23986fd2ba4104efe194b8cfb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
