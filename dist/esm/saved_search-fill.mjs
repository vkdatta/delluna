export const name="saved_search-fill";
export const id="dl_a516950e53cb0b8c6e3d";
export const url=new URL("../icons/ui/search-filter-sort/saved_search/saved_search-fill.svg?v=39040c919e2ddeef2bb6124a53307f9546da605ad021be2c016350cfbb40d04b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
