export const name="person-simple-bike";
export const id="dl_50e8e4ed63534e9f9c90";
export const url=new URL("../icons/people/users-accounts/person-simple-bike/person-simple-bike.svg?v=faf868814a3d98ed817a650515115cd13db68ab98f88bfc0f6e74d67347f24e3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
