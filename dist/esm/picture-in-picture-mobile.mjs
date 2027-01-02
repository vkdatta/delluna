export const name="picture-in-picture-mobile";
export const id="dl_87ab43c8a22df657d51d";
export const url=new URL("../icons/media/images-gallery/picture-in-picture-mobile/picture-in-picture-mobile.svg?v=11347d6f34985a9e0286171df53e58b2d0d85a2627893aeb1d7abc4f3da1a5f2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
