export const name="user-plus-thin";
export const id="dl_9830ddf70fa83b2bf951";
export const url=new URL("../icons/people/users-accounts/user-plus/user-plus-thin.svg?v=578414475538db2f99bf05c10ef64242043fb09a114de3056c5b059f022f9231",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
