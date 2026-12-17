export const name="file-minus-fill";
export const id="dl_6e31e906f2b448969d33";
export const url=new URL("../icons/files-storage/files/file-minus/file-minus-fill.svg?v=f562e1e5243720f5c72bc674cbdd981de2e08ec4f761355444857a0c0b648353",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
