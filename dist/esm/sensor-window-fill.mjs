export const name="sensor-window-fill";
export const id="dl_bbab22a438b1be0e2fcc";
export const url=new URL("../icons/smart-home/sensors-detectors/sensor-window/sensor-window-fill.svg?v=5fe0c1808f6dccb958d88558b739c14eaa3b1bd9db952c30788a96e98206f815",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
