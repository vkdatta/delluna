export const name="filter-retrolux-fill";
export const id="dl_a2d43fca0fdd34ae3376";
export const url=new URL("../icons/ui/search-filter-sort/filter-retrolux/filter-retrolux-fill.svg?v=0ba9127a3b9e9f3e67040b9ae6baa84ebc1e3f3bf85ff02b79d1434ca4640ce3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
