export const name="table-sign-fill";
export const id="dl_509bdca48a950dad7804";
export const url=new URL("../icons/text-editing/tables/table-sign/table-sign-fill.svg?v=e9d8826883c4eb64ebf5f2cdb1d72efe17974bfddf3b3716aa1c57a4007f9283",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
