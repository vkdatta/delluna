export const name="user-focus-fill";
export const id="dl_8be8552f96dab0bb1f94";
export const url=new URL("../icons/people/users-accounts/user-focus/user-focus-fill.svg?v=fdfd93a0bf89db5ac8c7f72ef581f890def3df830f5233da62bdc7e98ee77be3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
