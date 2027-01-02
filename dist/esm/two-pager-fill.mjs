export const name="two-pager-fill";
export const id="dl_6973f4920812c9c5b0c3";
export const url=new URL("../icons/files-storage/documents-notes/two-pager/two-pager-fill.svg?v=c900a376aed829a4fa47ac3763a20b18bb93171434df54b3364714be9677af2a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
