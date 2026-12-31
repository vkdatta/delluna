export const name="database-thin";
export const id="dl_ab96be55331342eba1a4";
export const url=new URL("../icons/files-storage/databases-drives/database/database-thin.svg?v=2da70a7e9ecb7687af68db365c9d61e7a47ae1db07a5de1043c2f59d513cce6e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
