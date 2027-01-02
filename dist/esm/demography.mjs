export const name="demography";
export const id="dl_a8f050467722db897c9f";
export const url=new URL("../icons/health-medical/medical-care/demography/demography.svg?v=b25764260b2c53be6a9ca97a07001c8412e4628b6fc6767908a77c2fa10160db",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
