export const name="healing";
export const id="dl_19f35710c632b234baa7";
export const url=new URL("../icons/health-medical/medical-care/healing/healing.svg?v=5ef38d43abea6d93fdbc05df19dd6cd04f9ad262e753e3620c27ad312276a13f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
