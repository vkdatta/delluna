export const name="file-py-fill";
export const id="dl_8a61360a25cc4b45a9aa";
export const url=new URL("../icons/files-storage/files/file-py/file-py-fill.svg?v=7ebf80f218cddb1016520337d3fa83cd3613fc3f13a394bc80d219bf0be85dff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
