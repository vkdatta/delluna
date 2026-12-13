export const name="note-pencil";
export const id="dl_7f7a6cfca1d74fc084c6";
export const url=new URL("../icons/files-storage/documents-notes/note-pencil/note-pencil.svg?v=85f05d1a02f8d808ca9b023e765e7dec7ec2d706313dddf464010f35c9469264",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
