export const name="folder_delete-fill";
export const id="dl_b157b239256a05a56c30";
export const url=new URL("../icons/files-storage/folders/folder_delete/folder_delete-fill.svg?v=013b9b38fef4bbcdc6766e32e801a27dce973814e0b0317580d46d55b60e7950",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
