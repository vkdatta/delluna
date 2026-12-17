export const name="desktop-tower";
export const id="dl_e2b603e64b8546779695";
export const url=new URL("../icons/devices/computers/desktop-tower/desktop-tower.svg?v=d0611c39c011e766829499a4d31c9e53dc27dfd58ae504f5f7a144cb2d5011d5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
