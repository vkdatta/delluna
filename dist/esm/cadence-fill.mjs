export const name="cadence-fill";
export const id="dl_a3f88d917223677ae039";
export const url=new URL("../icons/health-medical/fitness-wellness/cadence/cadence-fill.svg?v=6156308a35d944971697fb6b3df6746fb8d9f250a4502d361fac9a785844ae2e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
