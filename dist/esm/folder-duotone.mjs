export const name="folder-duotone";
export const id="dl_e8c20b74a6aa41158d05";
export const url=new URL("../icons/bug-folder-icons/folder/folder-duotone.svg?v=b5add716a62a1a81833f28e683aaf09c5a0ab89425145e293565a376fcc5f997",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
