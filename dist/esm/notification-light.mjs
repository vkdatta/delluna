export const name="notification-light";
export const id="dl_bddc9cf34c1f4e85bd92";
export const url=new URL("../icons/ui/status-alerts/notification/notification-light.svg?v=0bcdc3cef34dd4579e397ec5e5f1883d457a8b6fc9200e0c63c20aac7493a5bc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
