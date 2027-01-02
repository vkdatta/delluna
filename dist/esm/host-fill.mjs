export const name="host-fill";
export const id="dl_d9a53d2c02c01bcce613";
export const url=new URL("../icons/development/code/host/host-fill.svg?v=e97e1a3a70482706feabd89b2aa1d37dbeef9606e82020393e79ed22f8fbae90",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
