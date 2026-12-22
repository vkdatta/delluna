export const name="monitor-weight-gain-fill";
export const id="dl_ee433eff1b9dc4480869";
export const url=new URL("../icons/health-medical/fitness-wellness/monitor-weight-gain/monitor-weight-gain-fill.svg?v=16507f3f9998fb5afa7b0f6f1b436c0dcfd91f9ae0085379544b9c9730700eb8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
