export const name="heartbeat-fill";
export const id="dl_4b5218f0a90f4350a969";
export const url=new URL("../icons/health-medical/medical-care/heartbeat/heartbeat-fill.svg?v=d1ceb917a56d1ea875d4a08da0fef2586313a4f4896d48d352a3b6b9ece1cffb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
