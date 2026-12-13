export const name="file-plus";
export const id="dl_a1c74c6eb5a444738836";
export const url=new URL("../icons/files-storage/files/file-plus/file-plus.svg?v=557f2ee6fafdd7da3f9fb1ce8c93e9c8cf04fabfd2facb7474defa4d44789a1e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
