export const name="file-jpg-light";
export const id="dl_28b14f7b32994c499791";
export const url=new URL("../icons/files-storage/files/file-jpg/file-jpg-light.svg?v=6b4cb502fee9059c64f61bdeb6e3b1f6efd2d9fc8d3db2018e5a2843102de73c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
