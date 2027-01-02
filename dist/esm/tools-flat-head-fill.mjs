export const name="tools-flat-head-fill";
export const id="dl_8a6a356fdd9d5a74ceeb";
export const url=new URL("../icons/tools-energy/hand-tools/tools-flat-head/tools-flat-head-fill.svg?v=725ef8894e414a52723348f11c8bcb87c94b59ea2e9b317c11d041b0968b6b55",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
