export const name="local_pharmacy-fill";
export const id="dl_09f11f0d673b0368eaad";
export const url=new URL("../icons/health-medical/medical-care/local_pharmacy/local_pharmacy-fill.svg?v=5d02916c6e3c5beb01b16cc5dc11edec3cb73fb703fdb0fedc390b60f9fd5efd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
