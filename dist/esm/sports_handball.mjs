export const name="sports_handball";
export const id="dl_d4203fb71a2f623a0f74";
export const url=new URL("../icons/leisure/sports/sports_handball/sports_handball.svg?v=8ea3f2f795094d8e43833ce464ec1f1443c7e7d3e69a5642afb8c0f94e6529cd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
