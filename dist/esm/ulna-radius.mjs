export const name="ulna-radius";
export const id="dl_78c4ad1bab06c3cdf043";
export const url=new URL("../icons/health-medical/anatomy-specialties/ulna-radius/ulna-radius.svg?v=459023d5dae84e07769aaad24fae8a9fc5de1d003d130fd93239211a7685c7e2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
