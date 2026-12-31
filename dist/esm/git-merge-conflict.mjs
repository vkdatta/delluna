export const name="git-merge-conflict";
export const id="dl_a28185357acd411d8a51";
export const url=new URL("../icons/development/version-control/git-merge-conflict/git-merge-conflict.svg?v=bd17dd148602adf94dedc1e3555fb1e8d08a97b1535b2a3d9cf5fbfb2c917f44",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
