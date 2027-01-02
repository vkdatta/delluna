export const name="loupe-fill";
export const id="dl_38d961737c15fd082242";
export const url=new URL("../icons/ui/search-filter-sort/loupe/loupe-fill.svg?v=7f217221f397dcee300d335f554338245fe3f1ce6a15bf30e1d8d4d60f6ea1c8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
