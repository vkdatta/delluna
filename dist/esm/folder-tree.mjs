export const name="folder-tree";
export const id="dl_0480e45effcc41b49413";
export const url=new URL("../icons/files-storage/folders/folder-tree/folder-tree.svg?v=c3fc8a81167a484cff472b1484f1f58587cf0378eb7fbd5484118d7159f3e629",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
