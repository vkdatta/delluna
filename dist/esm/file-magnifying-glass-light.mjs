export const name="file-magnifying-glass-light";
export const id="dl_7d5a37b943254f399e23";
export const url=new URL("../icons/files-storage/files/file-magnifying-glass/file-magnifying-glass-light.svg?v=e5302931a2c37ebce8f4726186a9fc716c73c6c3b7e5ebb1259f3bc7e1d9b1e3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
