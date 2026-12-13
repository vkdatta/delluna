export const name="hourglass-simple-high";
export const id="dl_0b4c48eeeefd48ccbe7e";
export const url=new URL("../icons/time/clocks-timers/hourglass-simple-high/hourglass-simple-high.svg?v=86acc19f9d4e798b9fe132d627d34fb37a2c4cf1199f7cb749d8c0c4615ead23",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
