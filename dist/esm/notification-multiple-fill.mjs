export const name="notification-multiple-fill";
export const id="dl_ecf8f29ffbddceb063bc";
export const url=new URL("../icons/ui/status-alerts/notification-multiple/notification-multiple-fill.svg?v=c186d68ef550568bde7a16500255da223bb38bce4585de8c111f1df29d90fde4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
