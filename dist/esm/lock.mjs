export const name="lock";
export const id="dl_a65d9ca60b2f4542a958";
export const url=new URL("../icons/security/locks/lock/lock.svg?v=b550010aa4523dffcd42f751c1aea99422f56c43baa9cf99516ea0fc5d7f69d0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
