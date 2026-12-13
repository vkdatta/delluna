export const name="user-round-pen";
export const id="dl_0a06e53d562046e191ec";
export const url=new URL("../icons/people/users-accounts/user-round-pen/user-round-pen.svg?v=3d477e4cd0f5a9fa6a04bdeb31dfcd9d8103d4abebac7d12ca7ebc7aa9e0d5ce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
