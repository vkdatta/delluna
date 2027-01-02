export const name="exclamation-mark-bold";
export const id="dl_f3c83efe57674462958e";
export const url=new URL("../icons/ui/status-alerts/exclamation-mark/exclamation-mark-bold.svg?v=57a79e616f38a99321a688f80ad323d6835fcf8663f06efa3d5c77611399bc0e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
