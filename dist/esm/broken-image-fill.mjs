export const name="broken-image-fill";
export const id="dl_504725011ad278dc7c18";
export const url=new URL("../icons/media/images-gallery/broken-image/broken-image-fill.svg?v=3179a06ee6ab44c3474123b480f9e346129a7ca3033d1fb74f3b0ec62480c53d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
