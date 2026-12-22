export const name="monitor_weight";
export const id="dl_344ae6fd1b902af5f57c";
export const url=new URL("../icons/health-medical/fitness-wellness/monitor_weight/monitor_weight.svg?v=787fe50c60161c4f7fda55415932b45bbacf7d9d7496b24dcd80eadf5ce93bac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
