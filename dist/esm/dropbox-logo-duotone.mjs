export const name="dropbox-logo-duotone";
export const id="dl_2482ed926c8b40ff8223";
export const url=new URL("../icons/brands/logos/dropbox-logo/dropbox-logo-duotone.svg?v=1e1206eb178dc8d931b14420f2170c937bd47ec9ae3eee7042bc83e97b2aaa85",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
