export const name="priority-high";
export const id="dl_b495584212b294ee2588";
export const url=new URL("../icons/ui/status-alerts/priority-high/priority-high.svg?v=e547cbf39f3e35081faa8378b685a2edecc0dbd3bd4a6bc2a7eec32ec86f8537",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
