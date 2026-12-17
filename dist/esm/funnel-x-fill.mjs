export const name="funnel-x-fill";
export const id="dl_e82e173a45b34f7f9b07";
export const url=new URL("../icons/ui/search-filter-sort/funnel-x/funnel-x-fill.svg?v=5ed75c95ef6636842d2e75d717aee5230c6348aa25be5cd12062fcfb58d694cf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
