export const name="air-traffic-control-duotone";
export const id="dl_1035ec9af3a14eddbfa8";
export const url=new URL("../icons/nature/weather/air-traffic-control/air-traffic-control-duotone.svg?v=4e7d30d2ecfb1f32fc90eb465f02e0fd777cf5708c2800728b2c843f2597f929",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
