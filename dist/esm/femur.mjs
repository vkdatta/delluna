export const name="femur";
export const id="dl_9ac0cb02c2b208b80258";
export const url=new URL("../icons/health-medical/anatomy-specialties/femur/femur.svg?v=839264695442940e1c5b0e9773e62259bd4fc4f8f7e22af9383df7abbcc06d17",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
