export const name="lock-laminated-open-light";
export const id="dl_b5ea0ae1e75a4e37a508";
export const url=new URL("../icons/security/locks/lock-laminated-open/lock-laminated-open-light.svg?v=96b603f61f7b6ead19fdfb01c2e778bb346e59c0e5f2aefb587c51d41ad3cf68",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
