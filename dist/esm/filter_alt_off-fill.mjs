export const name="filter_alt_off-fill";
export const id="dl_5ad961e74cefed4dda80";
export const url=new URL("../icons/ui/search-filter-sort/filter_alt_off/filter_alt_off-fill.svg?v=071511fb529a47fee365c79d93a4bad9746036a83dffb317cfeb96a6d04f4d52",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
