export const name="person-simple-fill";
export const id="dl_072851fb8c984bac909a";
export const url=new URL("../icons/people/users-accounts/person-simple/person-simple-fill.svg?v=b93ab83111a52018f2d516cf19e65d959263c3a4c42e52e34eb03ce7e8c5e086",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
