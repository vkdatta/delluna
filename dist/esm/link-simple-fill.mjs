export const name="link-simple-fill";
export const id="dl_d4b8c2d7071b45f7834c";
export const url=new URL("../icons/communication/sharing-links/link-simple/link-simple-fill.svg?v=601ae01a732bdfcfa7a3e01dbe1302a32c4bd03b60d73c5c3a8f051793105e6a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
