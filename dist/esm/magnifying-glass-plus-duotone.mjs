export const name="magnifying-glass-plus-duotone";
export const id="dl_2a2944e5366046758bc3";
export const url=new URL("../icons/ui/search-filter-sort/magnifying-glass-plus/magnifying-glass-plus-duotone.svg?v=b4804ddf84c7249758277bb7abeb138ef6dc9071287aa2fd10430a9ce204bd4e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
