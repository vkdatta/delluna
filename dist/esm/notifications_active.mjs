export const name="notifications_active";
export const id="dl_460c65ccbea33eb1c4fe";
export const url=new URL("../icons/ui/status-alerts/notifications_active/notifications_active.svg?v=afea5b805227de027b1764a52167cf45a58dfaf281331c3e8a96ea07c7e95c05",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
