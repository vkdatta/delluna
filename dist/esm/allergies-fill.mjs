export const name="allergies-fill";
export const id="dl_bc0f1191b9338357d7d4";
export const url=new URL("../icons/health-medical/medical-care/allergies/allergies-fill.svg?v=4a2833d4c9707234e65e298cad49830653b4a19ccedb9c34de0984f4a7322908",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
