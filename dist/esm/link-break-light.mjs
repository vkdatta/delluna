export const name="link-break-light";
export const id="dl_4ff2d9384e4348a29105";
export const url=new URL("../icons/communication/sharing-links/link-break/link-break-light.svg?v=6d185314de43a06cccc98a7ed52120e32842c7dc6aee79aa531112313ad3dc27",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
