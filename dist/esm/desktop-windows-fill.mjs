export const name="desktop-windows-fill";
export const id="dl_8aa74acca212aaf3ccbc";
export const url=new URL("../icons/devices/computers/desktop-windows/desktop-windows-fill.svg?v=f751cb2e895b69533c3807c743ec24749b5344b9c15405ba0d6f63531b5b3a7b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
