export const name="receipt-japanese-yen";
export const id="dl_c5caff52cd23455585fa";
export const url=new URL("../icons/files-storage/documents-notes/receipt-japanese-yen/receipt-japanese-yen.svg?v=b6b33fc2bcd1a2300efe5ca6f017bd90efda12cc830389dc1cd8173395ea7115",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
