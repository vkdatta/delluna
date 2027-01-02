export const name="memory";
export const id="dl_179e64cc9bcdd256e1fe";
export const url=new URL("../icons/files-storage/databases-drives/memory/memory.svg?v=dbac03b6ed0d64192086126bf888d73c3b3c545e4e1d259f82089b50a60daa56",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
