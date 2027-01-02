export const name="person-raised-hand-fill";
export const id="dl_e1949b8ef7ebd74890b2";
export const url=new URL("../icons/people/users-accounts/person-raised-hand/person-raised-hand-fill.svg?v=2779163ba6d7b01f1bde4ebca89c00cd815ce5dd771cd88730db5082d7d177fe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
