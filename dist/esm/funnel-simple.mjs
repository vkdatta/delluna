export const name="funnel-simple";
export const id="dl_82e1f8e135524df382fc";
export const url=new URL("../icons/ui/search-filter-sort/funnel-simple/funnel-simple.svg?v=84231c41ad9b9c962f468c184663e2ae5f7ea691d897bf39c5169a753fa7cfa9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
