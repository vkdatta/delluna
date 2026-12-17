export const name="user-square-fill";
export const id="dl_227598e2632d2a31ce5a";
export const url=new URL("../icons/people/users-accounts/user-square/user-square-fill.svg?v=787221e0bc4dc8a3d32e75529bc99c3106304f47da5ebe3c4291b29f9898007b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
