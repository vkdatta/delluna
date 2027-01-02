export const name="gas-meter";
export const id="dl_6569d331b911c9810a73";
export const url=new URL("../icons/transport/traffic-roads-fuel/gas-meter/gas-meter.svg?v=694ca07dcbeccf52cee11fc9cbc80394d45eb50accc00c4c01945ad4064f68c6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
