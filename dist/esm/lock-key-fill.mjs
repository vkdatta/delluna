export const name="lock-key-fill";
export const id="dl_772743babc7040558ac0";
export const url=new URL("../icons/security/locks/lock-key/lock-key-fill.svg?v=0a12a30d74b447649cd0e3855b9a5131629e8c2cd499f58106c7a398d8dff0ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
