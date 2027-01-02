export const name="drafts";
export const id="dl_b279b3ab4f662a2b8d96";
export const url=new URL("../icons/communication/email/drafts/drafts.svg?v=2e0d1cdb7cf3197776d3d2d1a036921e27912d1f67c29fd71842cef9ed630634",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
