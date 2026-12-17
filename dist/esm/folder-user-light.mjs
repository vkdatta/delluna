export const name="folder-user-light";
export const id="dl_3d72efae8bdd47a8a824";
export const url=new URL("../icons/files-storage/folders/folder-user/folder-user-light.svg?v=2ce9e0a896d8b04ecad9db3bc5e89eaf68ac7570bf09278c9bbe8d2144606932",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
