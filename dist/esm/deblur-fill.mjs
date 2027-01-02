export const name="deblur-fill";
export const id="dl_45323f8600e5b18f38e4";
export const url=new URL("../icons/media/image-editing/deblur/deblur-fill.svg?v=8fe050995122c0840c16eba1aecad4511b799cc727fd23c0d2bc6714785df33d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
