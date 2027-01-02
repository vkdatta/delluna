export const name="monitor-weight-fill";
export const id="dl_294d9cce68de6f8f5556";
export const url=new URL("../icons/health-medical/fitness-wellness/monitor-weight/monitor-weight-fill.svg?v=09997ef10d39caaa3d8889e4a74bd87f231e7d2a0bf939db6e04583c6c628060",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
