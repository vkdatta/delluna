export const name="bluetooth-x";
export const id="dl_420b644c88e64b47bf06";
export const url=new URL("../icons/mobile/connectivity/bluetooth-x/bluetooth-x.svg?v=20c4c579f870371aa520c1e7c89b67f3bbc208770e2cc20578169b47ba49281c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
