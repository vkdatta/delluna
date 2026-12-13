export const name="cloud-off";
export const id="dl_b30b41120fe848129d36";
export const url=new URL("../icons/files-storage/cloud/cloud-off/cloud-off.svg?v=b5c59d57c8ec3d575d2bb4af298233a69154b93986cb170c8511fb5aa597f564",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
