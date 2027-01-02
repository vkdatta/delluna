export const name="panorama-photosphere-fill";
export const id="dl_3d1f2d8912c20a252353";
export const url=new URL("../icons/media/images-gallery/panorama-photosphere/panorama-photosphere-fill.svg?v=76e35cffaf50f13c0fcfdc8479bf92bfeda64dfb44f458de9eebafd3b4ed0bde",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
