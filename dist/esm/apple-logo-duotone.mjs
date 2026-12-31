export const name="apple-logo-duotone";
export const id="dl_a8db04985b6f44b8b2b8";
export const url=new URL("../icons/brands/logos/apple-logo/apple-logo-duotone.svg?v=1061b62732dba1078e8121d8d4946335b019380dd9ff09f8a223e56ff55fd611",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
