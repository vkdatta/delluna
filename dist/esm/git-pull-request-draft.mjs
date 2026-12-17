export const name="git-pull-request-draft";
export const id="dl_5f05aad573244d808f2c";
export const url=new URL("../icons/development/version-control/git-pull-request-draft/git-pull-request-draft.svg?v=701eb9c77972ea9ef090675dddc1b0365680ea9b365412fd296b194ad0e86484",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
