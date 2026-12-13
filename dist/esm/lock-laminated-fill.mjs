export const name="lock-laminated-fill";
export const id="dl_8f2e5be5cb2b4e1c8f39";
export const url=new URL("../icons/security/locks/lock-laminated/lock-laminated-fill.svg?v=83b177d0825d991f436b8c286f8aae2ca35e4db90aa42b4a248716a1b8fc89c4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
