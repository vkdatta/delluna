export const name="folder-user-duotone";
export const id="dl_7cf191ca167e445eafff";
export const url=new URL("../icons/files-storage/folders/folder-user/folder-user-duotone.svg?v=7bea69965ebaf9368b6542cfe3b8e0f0b2ad3bca8151456f02da9ce52bfcc528",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
