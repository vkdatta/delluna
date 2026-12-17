export const name="warehouse-duotone";
export const id="dl_397a67a7923af01ebc34";
export const url=new URL("../icons/maps-places/buildings/warehouse/warehouse-duotone.svg?v=bce1c2ee8b4a5f7d7650830d02c40caaa038e6f5d38ae8d5731ecbf5067fedae",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
