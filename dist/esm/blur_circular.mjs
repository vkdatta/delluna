export const name="blur_circular";
export const id="dl_284d34e1cd15bc1fa5e0";
export const url=new URL("../icons/media/image-editing/blur_circular/blur_circular.svg?v=0a4110747f77afefe5f3866dd2acac6d5c27615aa1629da57aa03d9b359dc038",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
