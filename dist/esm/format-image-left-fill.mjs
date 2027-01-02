export const name="format-image-left-fill";
export const id="dl_a52ab333cfefe44a9a16";
export const url=new URL("../icons/text-editing/formatting/format-image-left/format-image-left-fill.svg?v=67de8c9a2fa9b22280ca62f7c4c5248d7d3995f569fb3b77bd6ea58f8f028188",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
