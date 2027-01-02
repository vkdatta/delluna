export const name="brightness-alert-fill";
export const id="dl_fa0945ba927e7889ce58";
export const url=new URL("../icons/ui/status-alerts/brightness-alert/brightness-alert-fill.svg?v=04c9310fe4afc52510e8b64a965b747852fa06db4a9ad789feb654818e62977b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
