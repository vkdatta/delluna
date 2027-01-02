export const name="hard-disk-fill";
export const id="dl_a69450afe9ae240d60ae";
export const url=new URL("../icons/files-storage/databases-drives/hard-disk/hard-disk-fill.svg?v=e1834f409e2ba95ffa2c89fc2f22aa51b8aeb24f6cefdc5a663a279493db7f2e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
