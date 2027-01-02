export const name="digital-wellbeing";
export const id="dl_9c5ac3222f9202b019b6";
export const url=new URL("../icons/health-medical/fitness-wellness/digital-wellbeing/digital-wellbeing.svg?v=8e5f2c1dfad04ba4aba6f3410b922bc8cbb198fcaf51d9e6a3ab9f233c4afe97",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
