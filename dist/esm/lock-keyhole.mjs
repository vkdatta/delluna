export const name="lock-keyhole";
export const id="dl_42d8546126d344d194f3";
export const url=new URL("../icons/security/locks/lock-keyhole/lock-keyhole.svg?v=f3b5ab36a7844242f47a4b133648be9c5766f63253608a543e9d51fb314f46e0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
