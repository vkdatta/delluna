export const name="downloading-fill";
export const id="dl_1b0fa8cc1f86b8bfb4d1";
export const url=new URL("../icons/files-storage/transfer-archive/downloading/downloading-fill.svg?v=b81a49116a4a3958fb9b020fced3ec9a142ab17ed79c06ef52695451304f277f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
