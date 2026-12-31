export const name="list-sort-ascending";
export const id="dl_ef35c3c2a20a4d29aacb";
export const url=new URL("../icons/text-editing/lists/list-sort-ascending/list-sort-ascending.svg?v=e96f4646fcb7580583a504133ad5466c45568c73657c8655fe622d89dfe22747",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
