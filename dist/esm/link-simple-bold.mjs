export const name="link-simple-bold";
export const id="dl_43814c2474824f589f56";
export const url=new URL("../icons/communication/sharing-links/link-simple/link-simple-bold.svg?v=6e657df99dd4f15c8ee7140cccfc1b0e154dc241a8b32f900f60449c5cd625df",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
