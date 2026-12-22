export const name="newspaper-clipping-duotone";
export const id="dl_700d850f0dbb4313b252";
export const url=new URL("../icons/files-storage/documents-notes/newspaper-clipping/newspaper-clipping-duotone.svg?v=83e7fec383ff54efa0cb4be17fe5439392e3c18e6137b228c02ce8a8dea2e339",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
