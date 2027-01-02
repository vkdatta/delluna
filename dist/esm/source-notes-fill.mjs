export const name="source-notes-fill";
export const id="dl_029f12516f42d1c3dcb5";
export const url=new URL("../icons/files-storage/files/source-notes/source-notes-fill.svg?v=65249d862cfc47b18e1d7469ec3dd94dd09153ab5af21766e47ef69516b51f66",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
