export const name="server-off";
export const id="dl_fef5953dddb3465d8c13";
export const url=new URL("../icons/files-storage/databases-drives/server-off/server-off.svg?v=9bd2b613189af048bb07ba992c5ee8d7e45f6420be6f20910a76b1485061ed59",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
