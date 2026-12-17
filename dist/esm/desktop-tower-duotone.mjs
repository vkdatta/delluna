export const name="desktop-tower-duotone";
export const id="dl_bd54b402f37742358b41";
export const url=new URL("../icons/devices/computers/desktop-tower/desktop-tower-duotone.svg?v=17a3642c08486c44fd9e594692b07c89e7ef734dbbcf15e2364156ba2ee6e6a2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
