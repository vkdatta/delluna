export const name="filter-fill";
export const id="dl_b89ff936a952b37efff4";
export const url=new URL("../icons/ui/search-filter-sort/filter/filter-fill.svg?v=d66271c653207041ce944a9bb5bb6b1a492e3604ec40fb8e5120617785f7d1ce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
