export const name="note-pencil-thin";
export const id="dl_84a4c8ef2c7f45d3bbfd";
export const url=new URL("../icons/files-storage/documents-notes/note-pencil/note-pencil-thin.svg?v=1aea5cd7ee3eccc659dd428909c5c99ba178e838c4348f7dd9601ba1ccb288f0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
