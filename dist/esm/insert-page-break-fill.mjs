export const name="insert-page-break-fill";
export const id="dl_a86b65cb358b3e8037b8";
export const url=new URL("../icons/files-storage/documents-notes/insert-page-break/insert-page-break-fill.svg?v=806e7f47a9333a8adce3231a263efdd1a459074eb33e29e4f86ad713aa3ddbef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
