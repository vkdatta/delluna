export const name="home-mini";
export const id="dl_82703b141a2104fe7f05";
export const url=new URL("../icons/smart-home/nest-devices/home-mini/home-mini.svg?v=605700f44777ff234a7bca4eb0fc8a1e6f62ca78d6491ed9e18fe5f47d7347d2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
