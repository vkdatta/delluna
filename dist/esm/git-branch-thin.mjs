export const name="git-branch-thin";
export const id="dl_aa784b61ae2f44aab239";
export const url=new URL("../icons/development/version-control/git-branch/git-branch-thin.svg?v=702ed51aa3baca2477ee56944189be80f8d46b010b964fda19c37cd6b0bdde29",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
