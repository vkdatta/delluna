export const name="asclepius-light";
export const id="dl_7646f1a2c1694a35a427";
export const url=new URL("../icons/health-medical/medical-care/asclepius/asclepius-light.svg?v=6917b028cd3051a97a7ee965a0701415794bb28c2839ab0b2a64a3f99834fc76",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
