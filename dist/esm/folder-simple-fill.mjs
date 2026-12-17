export const name="folder-simple-fill";
export const id="dl_8b6ce2fa91a146a08d85";
export const url=new URL("../icons/files-storage/folders/folder-simple/folder-simple-fill.svg?v=6c64a3e669fb6a9c0a88f7b313b0277ccf522d28da9b1c29b6a3cfe7316c483d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
