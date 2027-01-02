export const name="rebase-edit-fill";
export const id="dl_1b989cfd15e269dddb9f";
export const url=new URL("../icons/development/code/rebase-edit/rebase-edit-fill.svg?v=0f15ba54da1e9c52dba340f846cc4dbdfa8652938c8e911fb21de70606c04617",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
