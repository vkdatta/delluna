export const name="git-compare";
export const id="dl_fae74b6548a747248ef8";
export const url=new URL("../icons/development/version-control/git-compare/git-compare.svg?v=84b9c51fb744f99b84f0dbd0d7dc1d354a9863a207594b86c3837623c56bb7f7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
