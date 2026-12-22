export const name="trail-length";
export const id="dl_f24a7dd0320bdfed5479";
export const url=new URL("../icons/health-medical/fitness-wellness/trail-length/trail-length.svg?v=f143f8cd030d5be72f1e6dc1046675f027ddfb14a2e5ea70fd37909743851354",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
