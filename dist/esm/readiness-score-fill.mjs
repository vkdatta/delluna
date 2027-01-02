export const name="readiness-score-fill";
export const id="dl_8ac15df6189c66a2b428";
export const url=new URL("../icons/health-medical/fitness-wellness/readiness-score/readiness-score-fill.svg?v=b067fb2b401ddad3b10e96b8d6daaf5da72a538f830e9cf3993a8248b93be4e8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
