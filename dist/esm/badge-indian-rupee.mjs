export const name="badge-indian-rupee";
export const id="dl_e8c274543c814bf6b52f";
export const url=new URL("../icons/people/users-accounts/badge-indian-rupee/badge-indian-rupee.svg?v=caf5595318730918c72b84855cf7549920e953d02398cf9f00fa5c4fd5026349",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
