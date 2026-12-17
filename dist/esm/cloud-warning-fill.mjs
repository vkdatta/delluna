export const name="cloud-warning-fill";
export const id="dl_4f98e0c2cb1849ada8a8";
export const url=new URL("../icons/files-storage/cloud/cloud-warning/cloud-warning-fill.svg?v=da2766edcb4d0103f0efe3fa6c4505d8906a75ef52bc7bac2065b72be73d1022",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
