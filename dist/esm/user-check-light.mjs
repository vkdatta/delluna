export const name="user-check-light";
export const id="dl_f796242e6d477c3ac763";
export const url=new URL("../icons/people/users-accounts/user-check/user-check-light.svg?v=0debd6b5ab98475d92ce11cb579f0cccd38aca1750b6802c0b9747b5b7d2afbd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
