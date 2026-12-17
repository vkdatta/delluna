export const name="note-pencil-bold";
export const id="dl_61f84f7779214c02947b";
export const url=new URL("../icons/files-storage/documents-notes/note-pencil/note-pencil-bold.svg?v=29aad7b571e148501e49f139deba37d8156fe7ca1f0a38eb730e59e39a57e8c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
