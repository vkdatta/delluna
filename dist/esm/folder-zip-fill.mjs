export const name="folder-zip-fill";
export const id="dl_449439799dadde588128";
export const url=new URL("../icons/files-storage/folders/folder-zip/folder-zip-fill.svg?v=4babab5b33c402fe968354f695d289cbd18bd74b395a8d6ce75b76c9efbbfedd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
