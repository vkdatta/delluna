export const name="arrow-elbow-right-down-thin";
export const id="dl_c6f0ed3cbf2d4c1cba71";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-right-down/arrow-elbow-right-down-thin.svg?v=6407b62816c434715aee380ec2520058e1c286f48d5258dc20de785e32c110a5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
