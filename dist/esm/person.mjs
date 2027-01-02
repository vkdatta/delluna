export const name="person";
export const id="dl_308c2dcab3fe11cf4f3f";
export const url=new URL("../icons/people/users-accounts/person/person.svg?v=ed6bb35425a5fc31cffeeffb67a06c21ab7e82e7809b9c366e0bb0fd5c5786c3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
