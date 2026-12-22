export const name="zone-person-alert-fill";
export const id="dl_ca3ed92e62168435bce6";
export const url=new URL("../icons/people/users-accounts/zone-person-alert/zone-person-alert-fill.svg?v=15375f5fded81154ebd234e72559cc75be29ac71caa20f7b26661b2bc44bd00b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
