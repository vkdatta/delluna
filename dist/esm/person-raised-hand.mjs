export const name="person-raised-hand";
export const id="dl_73fcef60e65c5066b79d";
export const url=new URL("../icons/people/users-accounts/person-raised-hand/person-raised-hand.svg?v=14124c131a28e81d1ff2e5511193cf44cc1a9c1eb112ac89c5eb59ae473e8a00",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
