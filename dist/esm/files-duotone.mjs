export const name="files-duotone";
export const id="dl_10a091b7b91d4d95ac2a";
export const url=new URL("../icons/files-storage/files/files/files-duotone.svg?v=359d6d0465ad9b0a690a89e5dcbaeafbc83985eb4979140dc24382e48214ad1d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
