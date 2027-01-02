export const name="logo-dev";
export const id="dl_6f1d02cfce288d1e16df";
export const url=new URL("../icons/brands/logos/logo-dev/logo-dev.svg?v=73351bb0a7243f226e27c9b071c38338e9cdefa3c4a0e0be18ad2d0bd94ab30f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
