export const name="empty-dashboard";
export const id="dl_b63fbccee416c95b4256";
export const url=new URL("../icons/ui/layout-panels/empty-dashboard/empty-dashboard.svg?v=0b1653e424a2289184d2126c4a0da1e88e38f98939632b1c7ad763f6fd90d23c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
