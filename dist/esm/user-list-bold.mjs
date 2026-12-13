export const name="user-list-bold";
export const id="dl_b9427cdbe724a5c3f6f9";
export const url=new URL("../icons/people/users-accounts/user-list/user-list-bold.svg?v=ad12ab6a6b985a8ca93c387b6311f4eb83bc08800ebd71edbb54ac8a9bfaf562",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
