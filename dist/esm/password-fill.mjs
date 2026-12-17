export const name="password-fill";
export const id="dl_5deaf1ea0d43484ba935";
export const url=new URL("../icons/security/keys-passwords/password/password-fill.svg?v=0fced9a5dba0c0bf2434fff4ea35f146bc7a1449de40e0aba1d104efdd619ae8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
