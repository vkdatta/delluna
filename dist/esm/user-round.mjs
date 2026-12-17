export const name="user-round";
export const id="dl_94809bb65a2845c589ca";
export const url=new URL("../icons/people/users-accounts/user-round/user-round.svg?v=c542b6febd266f159e8dba2f268aee72aa262723b40c04b1bfb6819cc9a22be9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
