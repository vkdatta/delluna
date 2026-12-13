export const name="paperclip-duotone";
export const id="dl_475a0c9867db4b25b074";
export const url=new URL("../icons/communication/sharing-links/paperclip/paperclip-duotone.svg?v=54e155b0d8c5c0cd63a1304b68f2d189553e50c9e66d434077e4bed90749e384",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
