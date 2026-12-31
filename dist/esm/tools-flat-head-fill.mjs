export const name="tools-flat-head-fill";
export const id="dl_8a6a356fdd9d5a74ceeb";
export const url=new URL("../icons/tools-energy/hand-tools/tools-flat-head/tools-flat-head-fill.svg?v=007add3599e9f8a6d03ea476992c71dc8d1eb8b30ac4b549e5a2e4709e941538",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
