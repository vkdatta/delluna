export const name="paperclip-horizontal";
export const id="dl_a2f04ff39ca24e638d87";
export const url=new URL("../icons/communication/sharing-links/paperclip-horizontal/paperclip-horizontal.svg?v=85a82f25b665f2f7e512f2be5f5f3d080a0bd021c838234ecb91f06ddc5b7b5b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
