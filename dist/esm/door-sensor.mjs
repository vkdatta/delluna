export const name="door-sensor";
export const id="dl_b049c41f736d745b57a6";
export const url=new URL("../icons/smart-home/doors-windows-furniture/door-sensor/door-sensor.svg?v=2dff18a04fec588b8e85a15e1edf7f14381e4ace821f896df136ab1909125ce4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
