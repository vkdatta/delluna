export const name="amazon-logo-duotone";
export const id="dl_0f33dec1a2e04fca9926";
export const url=new URL("../icons/brands/logos/amazon-logo/amazon-logo-duotone.svg?v=f991cb26a27a5f0b99ee065b50ecffbaccce27eae491ef4a4549e8141ef16857",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
