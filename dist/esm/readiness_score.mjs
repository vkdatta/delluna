export const name="readiness_score";
export const id="dl_2a076a1770af8e2992ea";
export const url=new URL("../icons/health-medical/fitness-wellness/readiness_score/readiness_score.svg?v=d3d21575653b3b667b9203ae20c114838e62958d18dee2329f535fe55a86f262",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
