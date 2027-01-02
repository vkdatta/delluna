export const name="warning-diamond-light";
export const id="dl_e1da4a3c57e06512000b";
export const url=new URL("../icons/ui/status-alerts/warning-diamond/warning-diamond-light.svg?v=705239f7b5e243468530a36ebb4c79e1cb31563a0e11442283cd44ed89cf87e9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
