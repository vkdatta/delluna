export const name="folder-lock-fill";
export const id="dl_e4853431e9d64642b8ee";
export const url=new URL("../icons/files-storage/folders/folder-lock/folder-lock-fill.svg?v=93d9e843202107696f70a475fd35cfc3b9a653483dae48fe0e4e7be41897782c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
