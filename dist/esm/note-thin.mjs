export const name="note-thin";
export const id="dl_aff2051b326845d989e2";
export const url=new URL("../icons/files-storage/documents-notes/note/note-thin.svg?v=9bca701128ed7abbcbfcc3c106b2b99267734342c3a02a53fddb61a04b43388f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
