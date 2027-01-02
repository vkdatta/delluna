export const name="security-key";
export const id="dl_fa8d4f17aca4768bc208";
export const url=new URL("../icons/security/shields-protection/security-key/security-key.svg?v=46b8a2416c907c063f1efb9809a99c4cc5da8f6cb0704cae91cd64a114d54c54",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
