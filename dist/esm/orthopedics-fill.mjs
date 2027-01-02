export const name="orthopedics-fill";
export const id="dl_66cffc3a1123d92f0782";
export const url=new URL("../icons/health-medical/medical-care/orthopedics/orthopedics-fill.svg?v=3c64555050595000f62c465c0ec97500c73fb5fbc4756fad30227c0c5cae277e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
