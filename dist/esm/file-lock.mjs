export const name="file-lock";
export const id="dl_6e24ab43d1984c358f51";
export const url=new URL("../icons/files-storage/files/file-lock/file-lock.svg?v=4bee7d995895e720161295b2ff0cbd05cc448d4ff7efd29386fb702e99ea3aef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
