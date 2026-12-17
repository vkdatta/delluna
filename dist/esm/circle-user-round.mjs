export const name="circle-user-round";
export const id="dl_581158a55b3140f6a88f";
export const url=new URL("../icons/people/users-accounts/circle-user-round/circle-user-round.svg?v=af26502ab4a27666dba8f8db76ee4f9e9fe6dab8b893347593ad2a45ded96bcd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
