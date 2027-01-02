export const name="notification-multiple";
export const id="dl_dd3df237a4fdb48f74fd";
export const url=new URL("../icons/ui/status-alerts/notification-multiple/notification-multiple.svg?v=1ed2da1e186fa0988dbd5de7507245c9181b63a0be8b452a85e8e66a175a3308",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
