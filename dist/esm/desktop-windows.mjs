export const name="desktop-windows";
export const id="dl_95ff6e467207f2e91fca";
export const url=new URL("../icons/devices/computers/desktop-windows/desktop-windows.svg?v=e48b42c286ad94c5d7d2c656403a9a402efc779f34b78e72e1b08c355eb888cd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
