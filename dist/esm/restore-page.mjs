export const name="restore-page";
export const id="dl_fb076703afa8248dde74";
export const url=new URL("../icons/files-storage/documents-notes/restore-page/restore-page.svg?v=b2ed60e6ac476a62e9144db8d253b360a014f2ce2445790efb55569e200611f1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
