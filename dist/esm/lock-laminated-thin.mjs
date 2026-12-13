export const name="lock-laminated-thin";
export const id="dl_97117c5c965846549c64";
export const url=new URL("../icons/security/locks/lock-laminated/lock-laminated-thin.svg?v=d84f3038f73db3b18fcf593706705eb78c34f03d50f6f332bea435783a47bf5a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
