export const name="folder-simple-dashed";
export const id="dl_8a89d29cb964493cb5a9";
export const url=new URL("../icons/files-storage/folders/folder-simple-dashed/folder-simple-dashed.svg?v=d5f23b371a146a920a81947bb77d1d4a62a1836f469ff83d037751b44b873957",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
