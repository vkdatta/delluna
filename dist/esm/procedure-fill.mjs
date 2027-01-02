export const name="procedure-fill";
export const id="dl_1a58df6d884860305d1c";
export const url=new URL("../icons/health-medical/medical-care/procedure/procedure-fill.svg?v=67e5893f14c1ea993f497e72255c406ed438dafa971bd07ae8bdb78fc45671ff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
