export const name="hematology";
export const id="dl_7bb65fea1ebe57112eb9";
export const url=new URL("../icons/health-medical/anatomy-specialties/hematology/hematology.svg?v=8b45358896d8b5bd270e754a6c63c225b1bc7b3f08e78728fd230d33cb7151d7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
