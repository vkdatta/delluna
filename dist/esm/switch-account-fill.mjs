export const name="switch-account-fill";
export const id="dl_db95371c887a2d5bd56d";
export const url=new URL("../icons/people/users-accounts/switch-account/switch-account-fill.svg?v=6b325c6904891f9fa5f62a5bbca0e523e17ba0e01fd223c7366c7042c54fec5e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
