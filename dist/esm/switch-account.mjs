export const name="switch-account";
export const id="dl_cd7b6c54754bf8a94add";
export const url=new URL("../icons/people/users-accounts/switch-account/switch-account.svg?v=881e36952e9878c665316c84a13e1792ab916af354c61d8ba70b28db1f4607ba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
