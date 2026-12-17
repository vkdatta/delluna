export const name="folder-key";
export const id="dl_6f11559c32ec42769e36";
export const url=new URL("../icons/files-storage/folders/folder-key/folder-key.svg?v=f2b7632797b007f186a3b1f5ee4bb84f6ace71e11ae0d323563b85b098bdec03",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
