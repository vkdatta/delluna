export const name="search-alert";
export const id="dl_d64602537a694524b35f";
export const url=new URL("../icons/ui/search-filter-sort/search-alert/search-alert.svg?v=2c085747e35d9a12f1a372c84012e6f8cc2bec0624251e3e9fedaa2d7fa7750b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
