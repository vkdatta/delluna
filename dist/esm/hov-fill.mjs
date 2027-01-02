export const name="hov-fill";
export const id="dl_e04854675612e19a42c5";
export const url=new URL("../icons/transport/traffic-roads-fuel/hov/hov-fill.svg?v=600e6a0f3f74266f01aaa3f844d47f486d6450a988c9012f9fd10407129e3099",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
