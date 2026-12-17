export const name="filter_arrow_right-fill";
export const id="dl_1c77763ee9d5e1b75c9d";
export const url=new URL("../icons/ui/search-filter-sort/filter_arrow_right/filter_arrow_right-fill.svg?v=5ee9d30cff4cace996bee17bf58ece628a4512239c3193086adabd4cf73e68e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
