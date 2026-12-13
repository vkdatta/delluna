export const name="receipt-swiss-franc";
export const id="dl_025b184694f349649c0b";
export const url=new URL("../icons/files-storage/documents-notes/receipt-swiss-franc/receipt-swiss-franc.svg?v=bf0a910a96c48b68b16d9cf1413ec04e2baf2123db49bd5da8907ced90a04af2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
