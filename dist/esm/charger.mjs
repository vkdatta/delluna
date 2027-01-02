export const name="charger";
export const id="dl_e8b074ee8b4abf2fb4e1";
export const url=new URL("../icons/tools-energy/power-electricity/charger/charger.svg?v=5ac15151a051576cdfe321891cb2003c915986af9ef6d0704b9fb7134c67a3cb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
