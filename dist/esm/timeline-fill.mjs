export const name="timeline-fill";
export const id="dl_a7e405d028aa3f0bb966";
export const url=new URL("../icons/data-charts/charts/timeline/timeline-fill.svg?v=ec7e9c3fe1442827279fde860744a430f0fdcc2e6457aa53188dc601a76c5bda",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
