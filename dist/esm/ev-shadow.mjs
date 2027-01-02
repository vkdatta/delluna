export const name="ev-shadow";
export const id="dl_fbc632170f7af50920cb";
export const url=new URL("../icons/transport/traffic-roads-fuel/ev-shadow/ev-shadow.svg?v=d69a04f04a73b92ef03416cc7a19c3b57d04ca7b24bcf5acb624fc447f902387",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
