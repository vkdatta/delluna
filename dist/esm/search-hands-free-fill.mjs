export const name="search-hands-free-fill";
export const id="dl_e2b395a2021409c1367a";
export const url=new URL("../icons/ui/search-filter-sort/search-hands-free/search-hands-free-fill.svg?v=af15e685eafef250e767c126e44cc9367ec0b2b9b2b2526531c5063bb79da3b7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
