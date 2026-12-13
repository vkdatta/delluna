export const name="search_off";
export const id="dl_8aa6478e575d86bdb8a9";
export const url=new URL("../icons/ui/search-filter-sort/search_off/search_off.svg?v=8f19b1b22a6d2e8ff3671a60398123e285d8dbbf6c556e7c635bbad14350c012",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
