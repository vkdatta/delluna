export const name="relax-fill";
export const id="dl_eae27dc25e62deef2f38";
export const url=new URL("../icons/health-medical/fitness-wellness/relax/relax-fill.svg?v=74a1253adafd22482782ac6667a138763a33b86c8db61aef7abae4a6c53718a3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
