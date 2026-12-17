export const name="file-cloud-light";
export const id="dl_94521b415892407db452";
export const url=new URL("../icons/files-storage/files/file-cloud/file-cloud-light.svg?v=4d1aae768bf8ee41d0a5e832e2d448aa3ec5b4f39f388f12d17273e5ec9b371a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
