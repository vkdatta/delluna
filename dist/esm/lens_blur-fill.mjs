export const name="lens_blur-fill";
export const id="dl_ba22a2cffc542cccb431";
export const url=new URL("../icons/media/image-editing/lens_blur/lens_blur-fill.svg?v=787b9a46dd525766ebde6897d915aeed33297293c6a57acca6d93b5a9e356233",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
