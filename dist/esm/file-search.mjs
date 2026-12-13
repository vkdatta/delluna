export const name="file-search";
export const id="dl_7ed11aa0308845d98612";
export const url=new URL("../icons/files-storage/files/file-search/file-search.svg?v=3c593c42de2becce3e6d97d9638d0318559efc3fd0ff34b536d302ea95c8f30e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
