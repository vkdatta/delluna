export const name="file-csv-fill";
export const id="dl_4032fab7d67d46ef90fe";
export const url=new URL("../icons/files-storage/files/file-csv/file-csv-fill.svg?v=4031b03ab3885e2bf6c9677c347d7b044507d35baf643844f8acc4947d2b7e4d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
