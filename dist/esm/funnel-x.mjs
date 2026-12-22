export const name="funnel-x";
export const id="dl_48b921a05ee94400b5d2";
export const url=new URL("../icons/ui/search-filter-sort/funnel-x/funnel-x.svg?v=7f70bd7210fc2875a9c0ad296921e3eea25c9268b896b95e4d248c25b8a9f936",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
