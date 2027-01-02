export const name="nest-thermostat-fill";
export const id="dl_a2134a4329ab45cdacfe";
export const url=new URL("../icons/smart-home/nest-devices/nest-thermostat/nest-thermostat-fill.svg?v=642cf911eb43303b6407d6791170bdd360c55018b4af07b74b4b7b5b6c02b811",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
