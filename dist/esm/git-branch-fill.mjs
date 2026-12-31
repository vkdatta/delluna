export const name="git-branch-fill";
export const id="dl_58c4ba61821d45cfb0e4";
export const url=new URL("../icons/development/version-control/git-branch/git-branch-fill.svg?v=be2eb99d7524324e266ddf8e17c6843622b4c8b2adda08ac9ffcbac7ec79e295",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
