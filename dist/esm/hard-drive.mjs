export const name="hard-drive";
export const id="dl_ea5e7c000d154ecd90aa";
export const url=new URL("../icons/files-storage/databases-drives/hard-drive/hard-drive.svg?v=1d23b1b1985633e653f2119fcdb65b1331a48bee493647c3a8b22bb3792881c9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
