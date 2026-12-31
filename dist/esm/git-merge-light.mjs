export const name="git-merge-light";
export const id="dl_b14571e9ff0f43e78f00";
export const url=new URL("../icons/development/version-control/git-merge/git-merge-light.svg?v=5cb0cfe12f57a6beae232b460aa69bf4cdef4a1262b6c98f455780e8e8a8f508",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
