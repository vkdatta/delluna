export const name="file_copy_off-fill";
export const id="dl_d13293beae4cf6d4e8d2";
export const url=new URL("../icons/files-storage/files/file_copy_off/file_copy_off-fill.svg?v=63fa267342cc528a270f4e8ae15ac22cfc47abcd2c5b1a45ec11462938825fb9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
