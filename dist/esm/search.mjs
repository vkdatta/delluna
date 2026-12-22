export const name="search";
export const id="dl_ddd4bb51c362da338c39";
export const url=new URL("../icons/ui/search-filter-sort/search/search.svg?v=ba246fa4bb2a1b01608d315c2339713d5b3202eb9ac49988057667189bc3bf49",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
