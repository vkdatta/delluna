export const name="git-pull-request-create";
export const id="dl_b4c86c925d4c446abf9a";
export const url=new URL("../icons/development/version-control/git-pull-request-create/git-pull-request-create.svg?v=9ecca257ae157eddda0c664cc1dd59c2a3507a3633f8786ecdfa20dcab673bb3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
