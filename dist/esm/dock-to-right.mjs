export const name="dock-to-right";
export const id="dl_11e80785ed1cbd744fff";
export const url=new URL("../icons/devices/peripherals/dock-to-right/dock-to-right.svg?v=0c582736a21565e29050cc956d18d8b72c71de619a5980ef30e32207caa6c7b2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
