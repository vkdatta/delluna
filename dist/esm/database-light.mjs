export const name="database-light";
export const id="dl_987b076f53ea48bc9096";
export const url=new URL("../icons/files-storage/databases-drives/database/database-light.svg?v=832bb56d3e53ee5809641f5dc95050b7a1d5be7eb98660752774ec6d62e4579a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
