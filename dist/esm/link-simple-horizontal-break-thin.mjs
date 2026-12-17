export const name="link-simple-horizontal-break-thin";
export const id="dl_f1b4913bc51d4b569bcb";
export const url=new URL("../icons/communication/sharing-links/link-simple-horizontal-break/link-simple-horizontal-break-thin.svg?v=4e23de9d24805694945ad68788f7a191f716bb60cff7dd4913d25627253e78a3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
