export const name="funnel-simple-x-light";
export const id="dl_1261409c5370491ca70a";
export const url=new URL("../icons/ui/search-filter-sort/funnel-simple-x/funnel-simple-x-light.svg?v=ebd7e8cc5019608bbf18132e7a9b7966292863b782a4b2f76ecccc5354cdc112",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
