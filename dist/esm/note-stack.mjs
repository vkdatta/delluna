export const name="note-stack";
export const id="dl_97ff658fcecdd40b0037";
export const url=new URL("../icons/files-storage/documents-notes/note-stack/note-stack.svg?v=6d4863dac0df0e43ccee0340524c6cd78196d79070a5ec5a8c7a214904cff4b6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
