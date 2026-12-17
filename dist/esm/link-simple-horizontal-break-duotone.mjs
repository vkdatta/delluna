export const name="link-simple-horizontal-break-duotone";
export const id="dl_36ce79b810664478b486";
export const url=new URL("../icons/communication/sharing-links/link-simple-horizontal-break/link-simple-horizontal-break-duotone.svg?v=b6ca770a2d5794e95d673d222ccd11666ed6ce8160a3177c5e502a44ca0b1e4d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
