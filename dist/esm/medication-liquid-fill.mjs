export const name="medication-liquid-fill";
export const id="dl_550c89dc75d0afce6ed3";
export const url=new URL("../icons/health-medical/medical-care/medication-liquid/medication-liquid-fill.svg?v=30f0ad47c70565dad681ce0d228e65f80c9c84af4d4e378357c7b5ef4cdf72b0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
