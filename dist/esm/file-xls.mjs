export const name="file-xls";
export const id="dl_79c84f83461b47a7beea";
export const url=new URL("../icons/files-storage/files/file-xls/file-xls.svg?v=c370ac77a9f4f10a04d0e5c929b4ffaab1a850b7e72d67d2cd8bb7a9ee5c6259",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
