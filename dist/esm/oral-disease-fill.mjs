export const name="oral-disease-fill";
export const id="dl_b4e404e83100d1a2f91b";
export const url=new URL("../icons/health-medical/anatomy-specialties/oral-disease/oral-disease-fill.svg?v=5a092effaa881e6ce14002a26cc0b1c3ca14979b800e64c7da01ccf45ccfcf1d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
