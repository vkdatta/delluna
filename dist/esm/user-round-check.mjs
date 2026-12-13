export const name="user-round-check";
export const id="dl_e2c37f8fbebb4822b60e";
export const url=new URL("../icons/people/users-accounts/user-round-check/user-round-check.svg?v=17fab15a89984cb5b86f36bb1d707e53bbe15d10f7acbe5b936a498be413dc8c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
