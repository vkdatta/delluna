export const name="magnifying-glass-minus-light";
export const id="dl_af818734f9f64e128e38";
export const url=new URL("../icons/ui/search-filter-sort/magnifying-glass-minus/magnifying-glass-minus-light.svg?v=ac412d24d0de9a9102ab4ae5de4964efa21f2efbef99fcdb878a14bda52039e4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
