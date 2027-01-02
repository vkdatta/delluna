export const name="kettle-fill";
export const id="dl_e68657e70df0eaa5dc1d";
export const url=new URL("../icons/smart-home/appliances-kitchen/kettle/kettle-fill.svg?v=eb71d46d5419dd507c3896fb80b38da709d51b398bbd8d4fda3070c455cc2a97",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
