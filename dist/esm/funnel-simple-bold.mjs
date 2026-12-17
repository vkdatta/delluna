export const name="funnel-simple-bold";
export const id="dl_e69392e9df3247d5a833";
export const url=new URL("../icons/ui/search-filter-sort/funnel-simple/funnel-simple-bold.svg?v=26b4ec690807f5b2c9201180342be46e9ec70471c728c32280f1637a80e85e46",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
