export const name="not-started";
export const id="dl_8f158f27b502a0301797";
export const url=new URL("../icons/ui/status-alerts/not-started/not-started.svg?v=ba57644f368572d60fdf7471015a893af98b7201fb07fdc2429f3ba32ea74a54",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
