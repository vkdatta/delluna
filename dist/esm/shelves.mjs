export const name="shelves";
export const id="dl_0be695da804563337185";
export const url=new URL("../icons/ui/layout-panels/shelves/shelves.svg?v=892f7d006cd9d52cf62dea32d5f302399de315085296073610224a8e90d69911",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
