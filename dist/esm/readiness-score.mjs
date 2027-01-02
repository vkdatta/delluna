export const name="readiness-score";
export const id="dl_2a076a1770af8e2992ea";
export const url=new URL("../icons/health-medical/fitness-wellness/readiness-score/readiness-score.svg?v=ea179ad60320c8e80eac9fce828115bbd9b651c7d2ae691bfb8798878a3da665",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
