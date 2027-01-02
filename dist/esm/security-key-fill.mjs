export const name="security-key-fill";
export const id="dl_24bd3b7b1fa5736d33db";
export const url=new URL("../icons/security/shields-protection/security-key/security-key-fill.svg?v=0563d6788bb9a06e723ef58a8d04af70ab2a29087f8424b1c637a1e4e8f41b87",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
