export const name="table-large";
export const id="dl_c4115b31caa5096d8aed";
export const url=new URL("../icons/text-editing/tables/table-large/table-large.svg?v=94e1e02040b606d96b9888f6e83b3d388d84af4dc226c85f4f3461032dde486f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
