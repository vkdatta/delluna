export const name="folder-search-2";
export const id="dl_74c5bdfa1e8846a5835d";
export const url=new URL("../icons/files-storage/folders/folder-search-2/folder-search-2.svg?v=8e5e93e3f549319f9e60f9fa6d143be9004eb52bb32b1e54e54ccce09dcd1aff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
