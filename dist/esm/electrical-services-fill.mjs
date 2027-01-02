export const name="electrical-services-fill";
export const id="dl_50dd68eb4cd320261b7b";
export const url=new URL("../icons/tools-energy/power-electricity/electrical-services/electrical-services-fill.svg?v=5e95efd1065ab5f89ad698370f09927fc7c5ec783366b99e0b4a9d5736522968",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
