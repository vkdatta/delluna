export const name="design-services-fill";
export const id="dl_e18f0f90557a7d36791c";
export const url=new URL("../icons/drawing-design/drawing-tools/design-services/design-services-fill.svg?v=2afd2efb3d5c3782e4df261d9e595e24f096acc3b71f8c0dfbc7d66c93d16b08",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
