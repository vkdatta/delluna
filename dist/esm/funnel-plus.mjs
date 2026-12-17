export const name="funnel-plus";
export const id="dl_ef98dc96940a4de68a09";
export const url=new URL("../icons/ui/search-filter-sort/funnel-plus/funnel-plus.svg?v=3bc8850f3a0ab572280e0df6be776c766db9c5a466772014abfb66cfd8ef2f6a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
