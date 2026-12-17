export const name="tray";
export const id="dl_8fecbd30e4e84f95bb17";
export const url=new URL("../icons/files-storage/documents-notes/tray/tray.svg?v=2fbf5c1b17b8b0aa58445720164692b2220092a4f61be440c54d83f7e16ceebd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
