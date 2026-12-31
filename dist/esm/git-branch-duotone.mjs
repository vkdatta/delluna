export const name="git-branch-duotone";
export const id="dl_4ead82490dbd4f3caf76";
export const url=new URL("../icons/development/version-control/git-branch/git-branch-duotone.svg?v=1ffc8cfe3f4545d4fdda3af028a238353d4ff063cdb0933ff7cfca22bdbe2f65",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
