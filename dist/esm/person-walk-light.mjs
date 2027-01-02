export const name="person-walk-light";
export const id="dl_959b42308b3641889804";
export const url=new URL("../icons/people/users-accounts/person-walk/person-walk-light.svg?v=a0c3a41224ef919690898e09871e1668a618a1912fb1d938c4245cd892177cdd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
