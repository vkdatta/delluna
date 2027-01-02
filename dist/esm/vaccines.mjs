export const name="vaccines";
export const id="dl_c68f35058b7d695b972a";
export const url=new URL("../icons/health-medical/medical-care/vaccines/vaccines.svg?v=ac102c402220632a61f7914236238399e36542ade219d494a0c66c1ebba6b74a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
