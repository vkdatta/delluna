export const name="table-2";
export const id="dl_16f281233c6d4d81bfd6";
export const url=new URL("../icons/text-editing/tables/table-2/table-2.svg?v=94cf8139dc20e8420246dbdf315d8aa2affc9fc275c53e3b710fed707dafc12f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
