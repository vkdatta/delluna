export const name="wifi-reconnect-fill";
export const id="dl_dd43f3f0b8c640c18806";
export const url=new URL("../icons/wifi-icons/wifi-reconnect/wifi-reconnect-fill.svg?v=d939231fb179c60d50a739691e688bd4dc9cd115c0bf9f22cd84719433755e39",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
