export const name="file-chart-column";
export const id="dl_2ade1b4bb9a64bef8000";
export const url=new URL("../icons/files-storage/files/file-chart-column/file-chart-column.svg?v=dfdc19051641422d69b2b0e17cb62847bb6b8d32267a1cca526313fc392fff46",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
