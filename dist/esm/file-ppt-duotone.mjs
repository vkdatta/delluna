export const name="file-ppt-duotone";
export const id="dl_ad21276e08c14bd7a92a";
export const url=new URL("../icons/files-storage/files/file-ppt/file-ppt-duotone.svg?v=33223c3ec22a195dc3d33d66f33c7af6faac03d8d4f907657a90453ca638aabf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
