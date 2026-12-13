export const name="nuclear-plant-bold";
export const id="dl_e3b79fdac8764bcba7e5";
export const url=new URL("../icons/tools-energy/power-electricity/nuclear-plant/nuclear-plant-bold.svg?v=b651ea2bcc776338d6f2ebdae04286a6d7b0576732452da29556c2ace4260e25",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
