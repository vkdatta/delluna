export const name="scanner-fill";
export const id="dl_a6cb0d3d5c51da3d3856";
export const url=new URL("../icons/devices/peripherals/adf-scanner/scanner/scanner-fill.svg?v=c67d6e707e409d77b52f0e42e867a6f8f7f0b65cfece3e39d6531e08cab7a172",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
