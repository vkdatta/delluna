export const name="backup-table-fill";
export const id="dl_93b1ef0ca53810c5b1d2";
export const url=new URL("../icons/files-storage/transfer-archive/backup-table/backup-table-fill.svg?v=f86f40eb5a03465d6ccb219238dc29bc1bb82290f4eddf7e0b9c549716d3f5cf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
