export const name="format-image-back-fill";
export const id="dl_5e8a724842f95bef5179";
export const url=new URL("../icons/text-editing/formatting/format-image-back/format-image-back-fill.svg?v=46ef45f4e75dc9b3ddd7c4d1ec6a23fb517163a509f47ea2304e91664c26abe9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
