export const name="directions-run";
export const id="dl_63b67ae60b40781e04b3";
export const url=new URL("../icons/health-medical/fitness-wellness/directions-run/directions-run.svg?v=5f3975d01608acae6583b680182db05a6c4361e7e116c134cec1642d95a125fc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
