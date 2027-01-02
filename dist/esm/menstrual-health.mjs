export const name="menstrual-health";
export const id="dl_22ced6db12c708424ddb";
export const url=new URL("../icons/health-medical/medical-care/menstrual-health/menstrual-health.svg?v=2cd55ba0b09a10b219ff9002a5735b31da6c50c9c4db48e6468b6e17bfb135ec",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
