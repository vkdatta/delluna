export const name="file-magnifying-glass-duotone";
export const id="dl_707962334c6c4cb99869";
export const url=new URL("../icons/files-storage/files/file-magnifying-glass/file-magnifying-glass-duotone.svg?v=d5862a4992bec67e20c020086625492f6d78eef169f84a62a139c865caff4433",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
