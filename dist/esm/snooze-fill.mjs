export const name="snooze-fill";
export const id="dl_60fea3c9a665c10e6781";
export const url=new URL("../icons/ui/status-alerts/snooze/snooze-fill.svg?v=ccc5b7e784bb5f4fa1fc9c98d1ec4912430bb390a5bec19ed3a3fed05d17f66c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
