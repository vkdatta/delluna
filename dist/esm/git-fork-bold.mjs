export const name="git-fork-bold";
export const id="dl_ab2c2633a02a43fbb002";
export const url=new URL("../icons/development/version-control/git-fork/git-fork-bold.svg?v=4511d54f0ae15e8a6858d04ad83460fba2a1ae7ba79a4fbdd9d5ea165ee2ce73",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
