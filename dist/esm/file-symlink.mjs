export const name="file-symlink";
export const id="dl_5960ed121fe44a2384a1";
export const url=new URL("../icons/files-storage/files/file-symlink/file-symlink.svg?v=6c3f84fbac5718ae2b19fe5c22faaf56bd7397144a786022e1f3c490854585dd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
