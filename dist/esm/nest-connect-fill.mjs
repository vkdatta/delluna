export const name="nest-connect-fill";
export const id="dl_74250f9d3519c649c552";
export const url=new URL("../icons/smart-home/nest-devices/nest-connect/nest-connect-fill.svg?v=760e35ce56d12b31c8fcc6ed095d791a580ad650e0e74bd9b451018e974cd79d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
