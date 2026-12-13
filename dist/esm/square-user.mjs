export const name="square-user";
export const id="dl_5a753f51990f475b8320";
export const url=new URL("../icons/people/users-accounts/square-user/square-user.svg?v=50c5c3a540cddd78d48a941da455c5df54417e9541113422238a9ac22e8bb23e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
