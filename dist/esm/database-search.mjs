export const name="database-search";
export const id="dl_a8aa72dd58f444949fe0";
export const url=new URL("../icons/files-storage/databases-drives/database-search/database-search.svg?v=71ed3e8cf600af98793d251bf7ec87746b54cd050a884f61578a85f1b1095527",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
