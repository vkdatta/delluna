export const name="dashboard-fill";
export const id="dl_965d14e0a75101c25b40";
export const url=new URL("../icons/ui/layout-panels/dashboard/dashboard-fill.svg?v=e14d9c89e537a5b2ccf9de9e0bbf4450b006d1b3994ec2ffa29b17c2e08d30e8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
