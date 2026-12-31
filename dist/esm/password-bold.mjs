export const name="password-bold";
export const id="dl_5b5053e097914cb4bf91";
export const url=new URL("../icons/security/keys-passwords/password/password-bold.svg?v=13cbc0f8856639e77fcc5ddab16a2717ce61ac829b0fc88a0d2a408ebd1f58f3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
