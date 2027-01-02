export const name="person-play-fill";
export const id="dl_7bf7e1a9ea69e1e2a4ed";
export const url=new URL("../icons/people/users-accounts/person-play/person-play-fill.svg?v=a736f3000ef0ca37b66b25f68ff8db0a9edd1ab58136ce85cc0cbc252efa3036",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
