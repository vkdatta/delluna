export const name="folder-open-fill";
export const id="dl_06c74b0cb3af4c95a10c";
export const url=new URL("../icons/files-storage/folders/folder-open/folder-open-fill.svg?v=f9e57c3d40ab536915f8302a4390405f5660ee7b7275a3f80b384d977c59373e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
