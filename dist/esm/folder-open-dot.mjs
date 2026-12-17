export const name="folder-open-dot";
export const id="dl_8e4516a25fe848bba119";
export const url=new URL("../icons/files-storage/folders/folder-open-dot/folder-open-dot.svg?v=28ae2770c1ed8c6176251f3442b1a1967124052bff91f90647e2187ebae8c11d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
