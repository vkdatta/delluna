export const name="person-thin";
export const id="dl_9233db67fb2748489f9e";
export const url=new URL("../icons/people/users-accounts/person/person-thin.svg?v=5e202eeb9af782a5027bb0d7b042790fb4dc85e63d2e83ab86e0f9c78fd76ad3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
