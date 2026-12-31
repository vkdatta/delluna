export const name="magnifying-glass-light";
export const id="dl_3562f3bbbc054c83af54";
export const url=new URL("../icons/ui/search-filter-sort/magnifying-glass/magnifying-glass-light.svg?v=e24a8c8778901b20b37d025f49c72ebfaa28c5f46d68c6c4fea82fa8f8bf1ee3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
