export const name="user-focus";
export const id="dl_5a86753cf9c3690b532c";
export const url=new URL("../icons/people/users-accounts/user-focus/user-focus.svg?v=c862a28997712ecac74fcbc76ed66a867cd7ce0437a00ff309c421dde1d302f5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
