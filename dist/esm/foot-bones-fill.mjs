export const name="foot-bones-fill";
export const id="dl_338721729577ce73f01e";
export const url=new URL("../icons/health-medical/anatomy-specialties/foot-bones/foot-bones-fill.svg?v=9d3e58545869fe1b751a9c9d1e0d94a93b8b3586b2f2b454e8cb19591e9cb85d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
