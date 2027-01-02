export const name="note-blank-bold";
export const id="dl_0fc04c4f50dd4593bcf4";
export const url=new URL("../icons/files-storage/documents-notes/note-blank/note-blank-bold.svg?v=f0cc9518577a5cabe1ef6b59509b6281d788e54234a0e379954fc63909470efd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
