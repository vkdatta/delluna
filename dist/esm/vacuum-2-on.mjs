export const name="vacuum-2-on";
export const id="dl_9efd90d6924d589e375b";
export const url=new URL("../icons/smart-home/appliances-kitchen/vacuum-2-on/vacuum-2-on.svg?v=e48a9492f71daedf8787ed34b44b051a3e0b562528f24988be3e6b1788ccfc5c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
