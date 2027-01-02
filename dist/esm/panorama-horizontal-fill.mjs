export const name="panorama-horizontal-fill";
export const id="dl_c00c278809a4493d247b";
export const url=new URL("../icons/media/images-gallery/panorama-horizontal/panorama-horizontal-fill.svg?v=3aa176af96f59fb2ab45853f1330d7bd7b8491e1701f54b0a2281ef9858a613e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
