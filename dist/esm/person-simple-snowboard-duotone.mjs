export const name="person-simple-snowboard-duotone";
export const id="dl_6569a44512fa4e968a1d";
export const url=new URL("../icons/people/users-accounts/person-simple-snowboard/person-simple-snowboard-duotone.svg?v=d4940540ac759c0266ab3be55ad4c4f9f220bb2a23c3139857a09d9a3403d6c0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
