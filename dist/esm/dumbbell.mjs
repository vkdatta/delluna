export const name="dumbbell";
export const id="dl_1c8726f7059b43a5bc6b";
export const url=new URL("../icons/health-medical/fitness-wellness/dumbbell/dumbbell.svg?v=9e0d54abf87b71e489dbe3e12739a3e8b25297b8076b267c520af57d66f75797",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
