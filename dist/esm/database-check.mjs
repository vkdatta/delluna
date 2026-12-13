export const name="database-check";
export const id="dl_d011341c3b5f4757a649";
export const url=new URL("../icons/files-storage/databases-drives/database-check/database-check.svg?v=6df41d8ab4609346fd871f112688c5491d7e5255f9ea968c8b78f644a3e6dc99",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
