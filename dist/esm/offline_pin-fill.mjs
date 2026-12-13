export const name="offline_pin-fill";
export const id="dl_a1e61965b22830d6c59b";
export const url=new URL("../icons/security/keys-passwords/offline_pin/offline_pin-fill.svg?v=eaa6119d8fab4e9aca1ad428fa877b793e97a84a9e6e77f03d239437bf2127ef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
