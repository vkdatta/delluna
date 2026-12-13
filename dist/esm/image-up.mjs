export const name="image-up";
export const id="dl_5d5beb6bbe4a42a2a294";
export const url=new URL("../icons/media/images-gallery/image-up/image-up.svg?v=6f814b20df35543e1566e132476da0a59e65399341c9d6023fcc04466af2fa9e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
