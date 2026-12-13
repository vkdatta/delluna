export const name="filter_down_small";
export const id="dl_16e8bcad37567a73f574";
export const url=new URL("../icons/ui/search-filter-sort/filter_down_small/filter_down_small.svg?v=61cdac238bfa3a15482c818816c98a52a8362270e924b4293eaf83ae821fb25d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
