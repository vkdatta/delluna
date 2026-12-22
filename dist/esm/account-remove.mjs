export const name="account-remove";
export const id="dl_d2b50d3dd7d9814ddb09";
export const url=new URL("../icons/people/users-accounts/account-remove/account-remove.svg?v=ab10c9a2d27c39d12506a96878903793ebb04cec60ab872aabe5a563eb6061fa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
