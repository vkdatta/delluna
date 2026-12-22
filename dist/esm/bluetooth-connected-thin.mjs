export const name="bluetooth-connected-thin";
export const id="dl_6d20b2c4327847a3ab28";
export const url=new URL("../icons/mobile/connectivity/bluetooth-connected/bluetooth-connected-thin.svg?v=0f9a1cd57e7e27e4c69d09fed46e39d7198dbf02647d742851085c0dd8d31df2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
