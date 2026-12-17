export const name="files-fill";
export const id="dl_c810c258f6b0408a9923";
export const url=new URL("../icons/files-storage/files/files/files-fill.svg?v=c014d33366aa415ac37a6ba55564fd17694250d3e9ec2e365d467154cc7eac66",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
