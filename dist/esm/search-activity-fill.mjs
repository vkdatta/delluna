export const name="search-activity-fill";
export const id="dl_528f13952b4f0fb2f0af";
export const url=new URL("../icons/ui/search-filter-sort/search-activity/search-activity-fill.svg?v=59dd09fe74ba0f8f899868cd947442d6992874db6d4039a6f39ed93ec282d5a5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
