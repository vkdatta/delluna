export const name="monitor-cloud";
export const id="dl_d98e00a343c4418bb11d";
export const url=new URL("../icons/devices/computers/monitor-cloud/monitor-cloud.svg?v=d8f237bcc29d4299101dae5d7afb3791f00cf694b611941680262d4830da924c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
