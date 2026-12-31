export const name="microsoft-excel-logo-duotone";
export const id="dl_0f66939ea65847d39fa9";
export const url=new URL("../icons/brands/logos/microsoft-excel-logo/microsoft-excel-logo-duotone.svg?v=5b23ef224295bd3c0a2c414a269bd136d3392b6ca3d3a1fca3ed1e19492bcca3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
