export const name="filter-list-fill";
export const id="dl_12da251e95d48cfe2552";
export const url=new URL("../icons/ui/search-filter-sort/filter-list/filter-list-fill.svg?v=19762506ee85bc199ef6717c2a50f02b02b134141190cbacc1f8ae17959f7d34",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
