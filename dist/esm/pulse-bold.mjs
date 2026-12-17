export const name="pulse-bold";
export const id="dl_93330a621aa547128192";
export const url=new URL("../icons/health-medical/fitness-wellness/pulse/pulse-bold.svg?v=44ec6cd1ca57de1c79111708d67f32d03f46d5efb2b828a52d8c7d9c28f0ddab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
