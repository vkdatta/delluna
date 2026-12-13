export const name="notebook-fill";
export const id="dl_a5cde38682d1474e8fbf";
export const url=new URL("../icons/files-storage/documents-notes/notebook/notebook-fill.svg?v=e58b383d37d18ce45302b0ad6c49d8ebca752e98ba40a75dfe0321583b8b8de0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
