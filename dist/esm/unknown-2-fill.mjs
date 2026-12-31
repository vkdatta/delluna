export const name="unknown-2-fill";
export const id="dl_e3d4791671e9f7d7caa4";
export const url=new URL("../icons/ui/status-alerts/unknown-2/unknown-2-fill.svg?v=4440c69ff1bb24fce6dad7f9e398ad4fb26228c25da561f12cb538bfdf4bb490",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
