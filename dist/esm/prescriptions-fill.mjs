export const name="prescriptions-fill";
export const id="dl_4efdf7a16f974f067f10";
export const url=new URL("../icons/health-medical/medical-care/prescriptions/prescriptions-fill.svg?v=a06009efe7720f8b67fb44bbbdbfcfd092af05607bab9ccb92f128ae90653497",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
