export const name="apk_document-fill";
export const id="dl_12f3ec8b4136ab0f936d";
export const url=new URL("../icons/files-storage/documents-notes/apk_document/apk_document-fill.svg?v=330be7ae60df625401f23bcbf227e35ef6bda5461a0c51b0056e37173cb0fe5b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
