export const name="columns-duotone";
export const id="dl_d5c97f9f11ec443184f8";
export const url=new URL("../icons/text-editing/tables/columns/columns-duotone.svg?v=1290d2c1552abd7833309a47a8dc150674f834d45c85e0e5fbab64006765fe8a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
