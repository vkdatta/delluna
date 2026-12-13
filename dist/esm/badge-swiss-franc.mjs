export const name="badge-swiss-franc";
export const id="dl_f089285fc87e422cb150";
export const url=new URL("../icons/people/users-accounts/badge-swiss-franc/badge-swiss-franc.svg?v=4909a8ba3ed3ef7a465c95b0cb6b80b5e85c52fac994a2945f1b74c58bc8880f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
