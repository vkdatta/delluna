export const name="database-arrow-down";
export const id="dl_cb909d4380474795abf7";
export const url=new URL("../icons/files-storage/databases-drives/database-arrow-down/database-arrow-down.svg?v=28d62a9afbf87a781a2b821aedfa7e65a0dfb846cf9127440097bc362874f527",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
