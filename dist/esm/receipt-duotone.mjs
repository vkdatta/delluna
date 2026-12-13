export const name="receipt-duotone";
export const id="dl_7cd77b195e5e4a0baaf5";
export const url=new URL("../icons/files-storage/documents-notes/receipt/receipt-duotone.svg?v=48bd25a0c53d8c5e49105a4208fd1297d30d89024eb04c5825983433fe256cc6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
