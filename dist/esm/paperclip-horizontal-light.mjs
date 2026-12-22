export const name="paperclip-horizontal-light";
export const id="dl_85eccc54d21d4deb8137";
export const url=new URL("../icons/communication/sharing-links/paperclip-horizontal/paperclip-horizontal-light.svg?v=9c1c021f50962269be83095249ce74e11b89585256f0d66ebce70667f4143096",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
