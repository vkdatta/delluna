export const name="emergency_heat_2-fill";
export const id="dl_d9b8834717c58a65399d";
export const url=new URL("../icons/health-medical/medical-care/emergency_heat_2/emergency_heat_2-fill.svg?v=e9c3ecfdf762dd2589716c205a96ffee6d82f4fc300d9138bdaa64094b4ff24a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
