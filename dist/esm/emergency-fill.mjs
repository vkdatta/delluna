export const name="emergency-fill";
export const id="dl_00d9a427acfd92bf9ea1";
export const url=new URL("../icons/health-medical/medical-care/emergency/emergency-fill.svg?v=b56e645282704a79f2fe34fa4adebdcf72fc16973747a288f07fa9c784717380",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
