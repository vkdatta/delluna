export const name="filter-blocks";
export const id="dl_c421269ee92c262dbd7e";
export const url=new URL("../icons/ui/search-filter-sort/filter-blocks/filter-blocks.svg?v=4b1e41bf8acac26ed593829cab847258fc1978a9a93eb9a0fb0f39fe60cb9f46",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
