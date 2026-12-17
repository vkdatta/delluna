export const name="find_replace";
export const id="dl_ace5ef530124ca2babca";
export const url=new URL("../icons/ui/search-filter-sort/find_replace/find_replace.svg?v=f637ef29d83f45dc5cf2d3225c85211f575d6a58fcd8e67cd364e69a4dd2c605",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
