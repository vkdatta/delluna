export const name="database-backup";
export const id="dl_b63690a24bd94c2ab362";
export const url=new URL("../icons/files-storage/databases-drives/database-backup/database-backup.svg?v=ca7a558017fd908c7cdb53b2365b7cb8ac48f20a1f138d62a3f073317787c9e7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
