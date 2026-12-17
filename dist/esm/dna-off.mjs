export const name="dna-off";
export const id="dl_290764e298894a0a8ce3";
export const url=new URL("../icons/health-medical/science-lab/dna-off/dna-off.svg?v=3e4678d40ce7dac8783371cfdabfeb510f39d440c5a5f778eacb85649d7678a6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
