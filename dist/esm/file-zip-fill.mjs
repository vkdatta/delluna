export const name="file-zip-fill";
export const id="dl_4e477be4cffb485b985a";
export const url=new URL("../icons/files-storage/files/file-zip/file-zip-fill.svg?v=3b4355954bef19b2572639dcb619e0e81513118dd76c3c2fc8bab6d9a23c9032",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
