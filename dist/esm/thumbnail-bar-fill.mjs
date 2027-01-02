export const name="thumbnail-bar-fill";
export const id="dl_cfb90e5c48e44b45d030";
export const url=new URL("../icons/ui/layout-panels/thumbnail-bar/thumbnail-bar-fill.svg?v=93c239e0cb1bf465ff957a108e8d0683e590505e3d98f2acead4888d1a0d8a7b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
