export const name="placeholder-duotone";
export const id="dl_10dc46564cda40b1aa36";
export const url=new URL("../icons/ui/layout-panels/placeholder/placeholder-duotone.svg?v=5d8babf56deca8b14663999fd3ac11d1529be670d3a8405c3994d20542f8f301",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
