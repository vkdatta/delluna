export const name="filter_remove";
export const id="dl_a87659ee379b4434454a";
export const url=new URL("../icons/ui/search-filter-sort/filter_remove/filter_remove.svg?v=9a9413cd7b9c8a586cf37c60a0d7a96ef0ddb18cb7cea3dc46ff76450fce2f96",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
