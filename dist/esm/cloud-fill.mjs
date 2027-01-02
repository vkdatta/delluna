export const name="cloud-fill";
export const id="dl_b18856b2b0f848dda552";
export const url=new URL("../icons/files-storage/cloud/cloud/cloud-fill.svg?v=f6cd33004a4073b56c2df63264711617c8a6cddfba89b19c7029b77b43f55ece",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
