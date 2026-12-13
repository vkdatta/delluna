export const name="user-circle-check-thin";
export const id="dl_231a23ebc102bf3dc5d5";
export const url=new URL("../icons/people/users-accounts/user-circle-check/user-circle-check-thin.svg?v=ea73ce1d651f7aea0d44eab80c3d4d14b47bea5a51429c57efd593967be81884",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
