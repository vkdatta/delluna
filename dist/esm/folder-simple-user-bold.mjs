export const name="folder-simple-user-bold";
export const id="dl_ad7ea5d37e6b4ff2a316";
export const url=new URL("../icons/files-storage/folders/folder-simple-user/folder-simple-user-bold.svg?v=c82d5076b19073f0aa53c704682e9cb32779adb78eeb02b183c1c243f88c89f9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
