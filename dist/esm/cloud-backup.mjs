export const name="cloud-backup";
export const id="dl_f0382c20e66c4ad98dff";
export const url=new URL("../icons/files-storage/cloud/cloud-backup/cloud-backup.svg?v=ddf434d7677ffa819dc51e2be1289e5bdb22cc5e97a6115ee6cc54a5d13246cb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
