export const name="file-exclamation-point";
export const id="dl_217e7210f1374096beea";
export const url=new URL("../icons/files-storage/files/file-exclamation-point/file-exclamation-point.svg?v=38d533ab8f1198a63b6876be169a794c6f63923d89ea947257cceaf8575477a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
