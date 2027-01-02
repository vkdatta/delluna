export const name="sort";
export const id="dl_018d4742825e7a6e7b97";
export const url=new URL("../icons/ui/search-filter-sort/sort/sort.svg?v=359beb4a1fd92946c3b9b3d5d948eb9e450034800dab78ea5eb2b1f8b704b385",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
