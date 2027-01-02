export const name="hematology-fill";
export const id="dl_7507af06572af7a4b49b";
export const url=new URL("../icons/health-medical/anatomy-specialties/hematology/hematology-fill.svg?v=af3b581d4307d44a7611d901ba9114a756d27147e4db22bedbcd93b83d3e821b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
