export const name="tibia-alt-fill";
export const id="dl_e7e72e7ca78679d375f8";
export const url=new URL("../icons/health-medical/anatomy-specialties/tibia-alt/tibia-alt-fill.svg?v=bf3b7326827d43b00c026c1446f2b06108c1c57aa5223ae34c2a30b2e5dbd115",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
