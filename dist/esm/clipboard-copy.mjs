export const name="clipboard-copy";
export const id="dl_355154f1f66f49a09797";
export const url=new URL("../icons/files-storage/documents-notes/clipboard-copy/clipboard-copy.svg?v=8d390a1ba425eb18c7f95e62fb8178680aad54138cf7b5b9f4bb409038b28d2a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
