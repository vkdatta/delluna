export const name="hard-drive-2";
export const id="dl_d08a21c6854aacb182d9";
export const url=new URL("../icons/files-storage/databases-drives/hard-drive-2/hard-drive-2.svg?v=df303cc4644644defdd90f94f10d131b1884ce03e3d44297c5a63808f45327fd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
