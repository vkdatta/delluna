export const name="immunology-fill";
export const id="dl_4092706acf48e308f719";
export const url=new URL("../icons/health-medical/anatomy-specialties/immunology/immunology-fill.svg?v=c3620dceb78581c164f23757df14097e601200bed97acf431ec07f3c3838a942",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
