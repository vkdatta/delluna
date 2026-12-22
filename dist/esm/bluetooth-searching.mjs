export const name="bluetooth-searching";
export const id="dl_5ab9741d25e241759ee4";
export const url=new URL("../icons/mobile/connectivity/bluetooth-searching/bluetooth-searching.svg?v=8b02b47a4b3b149695123082617bdfeb56dba46b0255625eab71fe3c94591198",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
