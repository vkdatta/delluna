export const name="rebase-edit-fill";
export const id="dl_1b989cfd15e269dddb9f";
export const url=new URL("../icons/development/code/rebase-edit/rebase-edit-fill.svg?v=af74441296150ecaf0fd2368a072080e48505561b578e44416eb0cdf50c38f1a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
