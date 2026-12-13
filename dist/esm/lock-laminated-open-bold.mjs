export const name="lock-laminated-open-bold";
export const id="dl_c914343530494202b571";
export const url=new URL("../icons/security/locks/lock-laminated-open/lock-laminated-open-bold.svg?v=0901f9420dab3f4bdd5be041bd8192d2f4a2e9a9473abc85c77498a020d30c2f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
