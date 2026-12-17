export const name="magnifying-glass-duotone";
export const id="dl_f08be23b87a1478f8747";
export const url=new URL("../icons/ui/search-filter-sort/magnifying-glass/magnifying-glass-duotone.svg?v=7a840ea2341e75cf1d9187e07223be4501d6c6078a064a4097be07c1b3a52fb6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
