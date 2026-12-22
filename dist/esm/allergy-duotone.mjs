export const name="allergy-duotone";
export const id="dl_8446134a531a4e698766";
export const url=new URL("../icons/health-medical/medical-care/allergy/allergy-duotone.svg?v=8969ec84db92943b7c0bbf741dc104cf6b8e2e05ad0e949c7f44880a3f3ebf74",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
