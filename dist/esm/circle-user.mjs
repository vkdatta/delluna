export const name="circle-user";
export const id="dl_10201d386cbf4cce9a4b";
export const url=new URL("../icons/people/users-accounts/circle-user/circle-user.svg?v=c37d215580b20d623cffa45becc51359d03fb6b558ce5a95df21e239310bec53",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
