export const name="sticky-note-2-fill";
export const id="dl_93d57a6edea0d4e38ef6";
export const url=new URL("../icons/files-storage/documents-notes/sticky-note-2/sticky-note-2-fill.svg?v=f053f1ec35c93cfd69022ad451effe39a438e21dd9b00fa8b68a95a516079c31",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
