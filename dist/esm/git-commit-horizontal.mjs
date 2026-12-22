export const name="git-commit-horizontal";
export const id="dl_a9b7ff036f9d44608e14";
export const url=new URL("../icons/development/version-control/git-commit-horizontal/git-commit-horizontal.svg?v=ddc4e81099fe6ac870c112df457891093816cb456fcd83efefad989a593f5cef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
