export const name="edit_notifications";
export const id="dl_dfeedf8d3bdc8266e403";
export const url=new URL("../icons/ui/status-alerts/edit_notifications/edit_notifications.svg?v=ac370adcc1a835aa18d38829a42fa33d8640e4d697eaf27470155574adb68a42",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
