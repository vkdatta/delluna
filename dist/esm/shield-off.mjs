export const name="shield-off";
export const id="dl_0f3581031fc44538b002";
export const url=new URL("../icons/security/shields-protection/shield-off/shield-off.svg?v=45a0a5004efbc9dc8cd7bd99bcd13936b6aa6373af624f9d7d99ce20a6f2813f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
