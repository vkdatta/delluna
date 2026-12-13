export const name="sticky-note";
export const id="dl_06a29c16f64746849052";
export const url=new URL("../icons/files-storage/documents-notes/sticky-note/sticky-note.svg?v=358af8479d3d000ae2b3f8d99832efd5bc98b22f5b8bcd34ac68e54766c6b5a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
