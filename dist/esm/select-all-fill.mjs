export const name="select-all-fill";
export const id="dl_4a2e235799bd2fbe9200";
export const url=new URL("../icons/ui/selection-controls/select-all/select-all-fill.svg?v=8ab98cceb3776ecc4bd3bb0cf7f158ff63afcff43bbe21ef2662fa2734124eb1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
