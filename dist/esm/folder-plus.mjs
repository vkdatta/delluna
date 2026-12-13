export const name="folder-plus";
export const id="dl_c128a57a4e2d4f21b280";
export const url=new URL("../icons/files-storage/folders/folder-plus/folder-plus.svg?v=313c4fad8a0386ce84b9327521743aad1a011195eccab9b59dd38365b89d5eef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
