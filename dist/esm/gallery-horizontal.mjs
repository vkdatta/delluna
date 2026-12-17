export const name="gallery-horizontal";
export const id="dl_4b92a09bf02a471980de";
export const url=new URL("../icons/media/images-gallery/gallery-horizontal/gallery-horizontal.svg?v=eb939c848efbb94f131e09351307f52d5b1c65c1c0d2c2183892bf386f91d824",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
