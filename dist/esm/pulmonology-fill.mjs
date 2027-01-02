export const name="pulmonology-fill";
export const id="dl_ad62c8abfdb7ea7e5283";
export const url=new URL("../icons/health-medical/medical-care/pulmonology/pulmonology-fill.svg?v=e9e756b365aee84f60d1d3571e4c7e6bfbb06e5a7ae137787788366cfe97835d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
