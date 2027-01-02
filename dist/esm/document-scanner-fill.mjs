export const name="document-scanner-fill";
export const id="dl_8bc709c16f9d83fbe2eb";
export const url=new URL("../icons/files-storage/documents-notes/document-scanner/document-scanner-fill.svg?v=a61986d3ec45099960213945a0b183025584a440e4227ad99789a3fb1255e201",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
