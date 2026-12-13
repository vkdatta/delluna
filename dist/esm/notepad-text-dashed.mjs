export const name="notepad-text-dashed";
export const id="dl_3c9f1f0cc50f466e9f1e";
export const url=new URL("../icons/files-storage/documents-notes/notepad-text-dashed/notepad-text-dashed.svg?v=c070afc4acdc5a339aa5b34c5a9585aa687e15d842cd4265e3ac1d43ade78e7f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
