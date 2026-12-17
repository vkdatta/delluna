export const name="image-broken-duotone";
export const id="dl_c5b29a936ce64e9bb058";
export const url=new URL("../icons/media/images-gallery/image-broken/image-broken-duotone.svg?v=68856b835a4f49477e522421f4cb9da348e46a580e316f50dc2ca1e8a2bf746a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
