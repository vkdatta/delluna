export const name="electric_bolt-fill";
export const id="dl_595a2427279bafd4815b";
export const url=new URL("../icons/tools-energy/power-electricity/electric_bolt/electric_bolt-fill.svg?v=e226ea9edce80e489e4c982ca622f34c4c760a99197266ae2333fe189c7fe556",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
