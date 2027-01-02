export const name="mobile-landscape";
export const id="dl_02cde01f3fc3d233dd5f";
export const url=new URL("../icons/mobile/phone/mobile-landscape/mobile-landscape.svg?v=1f02c55236d2b964c519b6afa984b6f4e6f2d718148b2ee65543a3de5c89dae3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
