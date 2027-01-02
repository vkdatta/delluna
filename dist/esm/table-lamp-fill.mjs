export const name="table-lamp-fill";
export const id="dl_cfe7597f1cc86354c919";
export const url=new URL("../icons/text-editing/tables/table-lamp/table-lamp-fill.svg?v=b74658540e386ab6f79675c0131d1873620e55365aef13baa2fa23bd96f6fb79",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
