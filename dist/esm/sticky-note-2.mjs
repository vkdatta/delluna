export const name="sticky-note-2";
export const id="dl_7df2a7186d4885477112";
export const url=new URL("../icons/files-storage/documents-notes/sticky-note-2/sticky-note-2.svg?v=6914396d6d70131b710c2e97573d621a8cae35b5e64f161e43ca1e7f48ba6a7e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
