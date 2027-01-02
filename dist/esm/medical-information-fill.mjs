export const name="medical-information-fill";
export const id="dl_0d920895b8d72c698523";
export const url=new URL("../icons/health-medical/medical-care/medical-information/medical-information-fill.svg?v=71577d0ec5fac7d5d2fbb41dec48bb25327e668eff22cded882972e2db1119e7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
