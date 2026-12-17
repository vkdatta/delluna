export const name="git-branch-minus";
export const id="dl_0ee5271a335741c3bc31";
export const url=new URL("../icons/development/version-control/git-branch-minus/git-branch-minus.svg?v=8f3941ddff47f20b11df4428368128e838c899b9c2e65b60f3c2fbac897cda79",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
