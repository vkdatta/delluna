export const name="traffic-signal-fill";
export const id="dl_f210a013ebd9a08abeee";
export const url=new URL("../icons/transport/traffic-roads-fuel/traffic-signal/traffic-signal-fill.svg?v=194fca8eb2328ae47e07246ad1d5ad4812ae60913e90092c666717716e725b88",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
