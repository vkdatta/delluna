export const name="chevrons-left-light";
export const id="dl_94b4895255ce48c4843e";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-left/chevrons-left-light.svg?v=8bc0614f592237d345d02751f56d4e2db1232a62330f5569ce78ae708eb48261",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
