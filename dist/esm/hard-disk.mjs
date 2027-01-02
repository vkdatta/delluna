export const name="hard-disk";
export const id="dl_47b26ac0c7490454ee70";
export const url=new URL("../icons/files-storage/databases-drives/hard-disk/hard-disk.svg?v=2948b7b7c4591de3c0c392244a6b62c4a9e479c17e9f1c2faf6fa43aad495d65",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
