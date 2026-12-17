export const name="square-exclamation-point";
export const id="dl_0f4b9151313d4c60a80d";
export const url=new URL("../icons/ui/status-alerts/square-exclamation-point/square-exclamation-point.svg?v=144aa816ce92952206be0722ac1d6d7591b45bbbb6e8f8465b6e3e5ad3489e2e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
