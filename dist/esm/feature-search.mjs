export const name="feature-search";
export const id="dl_9238bc94d3d629736b32";
export const url=new URL("../icons/ui/search-filter-sort/feature-search/feature-search.svg?v=ab5f9cca6a06f82b5232ed51fac91108b803adae347db63378117bb198fc8d84",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
