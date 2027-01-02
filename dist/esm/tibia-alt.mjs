export const name="tibia-alt";
export const id="dl_6971678bd9a2c593af3e";
export const url=new URL("../icons/health-medical/anatomy-specialties/tibia-alt/tibia-alt.svg?v=5edcb6de2a5c112bccd782e7f0043c4cde8571f259f9b2c1bd27d02842aa6f05",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
