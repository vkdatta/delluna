export const name="person-simple-run-fill";
export const id="dl_e400ae051fee4e56a64b";
export const url=new URL("../icons/people/users-accounts/person-simple-run/person-simple-run-fill.svg?v=e9a3605d41189fb552032bb391db5d862ef07c21464c2c27e847d86126a3d8db",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
