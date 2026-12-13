export const name="user-bold";
export const id="dl_b765a8d1ce21339d782a";
export const url=new URL("../icons/people/users-accounts/user/user-bold.svg?v=a4739174a602675d627b029aa524dd9345c56838ed1da34b5e1c3d02611792d5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
