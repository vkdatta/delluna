export const name="link-simple-break-bold";
export const id="dl_ef2587c2c01647c4a624";
export const url=new URL("../icons/communication/sharing-links/link-simple-break/link-simple-break-bold.svg?v=c3d5ada50015f28408e2e56788f8a7271fb3f748f80e71bafab51ff9d4b19d21",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
