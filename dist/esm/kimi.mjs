export const name="kimi";
export const id="dl_9c2dd11d1a62f2f5d6e6";
export const url=new URL("../icons/brands/logos/kimi/kimi.svg?v=3b38ec67f0332785bada06d20e5c0c8dc52d2f396f4dcbd92a4e34e77fbdd495",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
