export const name="motion-photos-auto";
export const id="dl_8da41cecb1b36b0cbc2a";
export const url=new URL("../icons/media/images-gallery/motion-photos-auto/motion-photos-auto.svg?v=7073c194e2a5d41fb5803eb4569d860a067ba05c960126379c85cd2569f004eb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
