export const name="live-help-fill";
export const id="dl_c8b97f394f1e1edc61bc";
export const url=new URL("../icons/ui/status-alerts/live-help/live-help-fill.svg?v=ceef1a97a73e3ea86607db28923dc0899b0c2dda28d55fea97c1c73b92b41d18",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
